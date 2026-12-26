/* Shared map chrome: floating search, mode indicator, and adaptive shop list. */
(() => {
  'use strict';
  const web = window.WEB_MAP_DISCOVERY === true;
  const desktop = window.WEB_DESKTOP_MAP_DISCOVERY === true;
  if (!window.IOS_UNIFIED_APP && !window.ANDROID_MAP_DISCOVERY && !web) return;

  function showModeSwitchGuide(modeButton, searchbar) {
    if (typeof document.createElement('dialog').showModal !== 'function') return;
    const key = 'ramen-mode-switch-guide-seen';
    const android = window.ANDROID_MAP_DISCOVERY ? window.AndroidNative : null;
    let seen = false;
    try { seen = android?.hasSeenModeSwitchGuide?.() || localStorage.getItem(key) === '1'; } catch (_) {}
    if (seen) return;

    function remember() {
      seen = true;
      try { android?.markModeSwitchGuideSeen?.(); } catch (_) {}
      try { localStorage.setItem(key, '1'); } catch (_) {}
    }
    modeButton.addEventListener('click', remember, { once: true });

    const deadline = Date.now() + 20000;
    function present() {
      if (seen) return;
      const icon = modeButton.querySelector('img');
      if (document.hidden || !icon || !searchbar.getClientRects().length ||
          document.querySelector('.modal.active, dialog[open], #ramen-photo-viewer.active')) {
        if (Date.now() < deadline) setTimeout(present, 600);
        return;
      }

      const guide = document.createElement('dialog');
      guide.id = 'ramen-mode-switch-guide';
      guide.setAttribute('aria-labelledby', 'ramen-mode-switch-title');
      guide.setAttribute('aria-describedby', 'ramen-mode-switch-description');
      guide.innerHTML = `
        <h2 id="ramen-mode-switch-title">表示するラーメンを切り替え</h2>
        <p id="ramen-mode-switch-description">地図の検索バーの左にあるアプリアイコンをタップすると、「家系」「二郎系」「両方」から選べます。</p>
        <form method="dialog"><button type="submit" value="acknowledged" autofocus>わかった</button></form>
      `;
      guide.prepend(icon.cloneNode());
      guide.addEventListener('close', () => {
        guide.remove();
        if (guide.returnValue === 'acknowledged') {
          modeButton.removeEventListener('click', remember);
          remember();
        }
      }, { once: true });
      document.body.append(guide);
      guide.showModal();
    }
    setTimeout(present, 1500);
  }

  function install() {
    const root = document.getElementById('map-a-root');
    const sheet = root?.querySelector('.map-a-card-region');
    const dock = root?.querySelector('.map-a-command-dock');
    const modeButton = document.getElementById('ios-header-mode-toggle') || document.getElementById('android-header-mode-toggle');
    if (!root || !sheet || !dock || (!modeButton && !web) || root.dataset.iosDiscoveryReady) return;
    root.dataset.iosDiscoveryReady = 'true';
    document.documentElement.classList.add('ios-map-discovery');

    const $ = selector => document.querySelector(selector);
    const mode = window.ANDROID_UNIFIED_MODE || 'iekei';
    const modeNames = { iekei: '家系', jiro: '二郎系', mixed: '統合' };
    const makeButton = (cls, label, text, action) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = cls;
      button.setAttribute('aria-label', label);
      button.textContent = text;
      button.addEventListener('click', action);
      return button;
    };
    const cardSizeKey = 'map-discovery-card-size';
    let preferredCardSize = 'card';
    try {
      if (localStorage.getItem(cardSizeKey) === 'peek') preferredCardSize = 'peek';
    } catch (_) {}
    let snap = preferredCardSize;
    // Other wide iOS windows keep the existing tablet layout.
    const wideQuery = window.matchMedia('(min-width: 600px) and (min-aspect-ratio: 4/5)');
    const androidLargeQuery = window.matchMedia('(min-width: 600px)');
    // Foldの内側画面は縦向き扱いでも、ほぼ正方形なら一覧と地図を横に並べられる。
    const androidSideQuery = window.matchMedia('(min-width: 600px) and (min-height: 540px) and (min-aspect-ratio: 9/10)');
    let wideLayout = !!window.IOS_UNIFIED_APP && wideQuery.matches;
    const usesLargeMapLayout = () => document.documentElement.classList.contains('ios-large-map');
    let duoView = 'list';
    let duoList = false;
    let duoListStowed = false;
    let listOpeningFocus = false;
    let listOpeningFocusFrame = 0;
    const firstListShopKey = 'map-discovery-yoshimuraya-list-opened';
    let firstListShopPending = mode !== 'jiro' && !shopIdFromLocation();
    try {
      if (localStorage.getItem(firstListShopKey) === '1') firstListShopPending = false;
    } catch (_) {}
    window.shouldCenterInitialDiscoveryListOnYoshimuraya = () => duoList && firstListShopPending;
    let lastDuoSelection = null;
    let scheduled = false;
    let drag = null;
    let ignoreClick = false;
    let listSignature = '';
    let lastMapActive;
    let lastNowPhase;
    const sizes = () => {
      const docked = sheet.parentElement === bottomDock;
      const h = root.clientHeight;
      const rootTop = root.getBoundingClientRect().top;
      const top = topControls.getBoundingClientRect().bottom - rootTop;
      const bottom = docked ? Math.max(0, rootTop + h - navigation.getBoundingClientRect().top)
        : parseFloat(getComputedStyle(sheet).bottom) || 0;
      const card = (parseFloat(getComputedStyle(root).getPropertyValue('--map-a-card-height')) || 118) + 16;
      return { peek: 72, card, full: Math.max(card, Math.min(500, h - top - bottom - (window.ANDROID_MAP_DISCOVERY ? 36 : 18))) };
    };

    const topControls = document.createElement('div');
    topControls.className = 'ios-map-top-controls';
    const searchbar = document.createElement('div');
    searchbar.className = 'ios-map-searchbar';
    // Move the original controls so their actions and unread state stay intact.
    const rememberHome = element => {
      const anchor = document.createComment('mobile control home');
      element.before(anchor);
      return () => anchor.after(element);
    };
    const restoreModeHome = modeButton && rememberHome(modeButton);
    const originalMode = modeButton && { className: modeButton.className, style: modeButton.getAttribute('style'), html: modeButton.innerHTML, label: modeButton.getAttribute('aria-label') };
    const actions = document.createElement('div');
    actions.className = 'ios-map-search-actions';
    const headerActions = [
      ['#app-announcement-bell', 'お知らせ'],
      ['.header-buttons [onclick="reloadCurrentTab()"]', '店舗データを更新'],
      ['.header-buttons [onclick="openSettingsModal()"]', 'アプリ設定']
    ].map(([selector, label]) => {
      const button = $(selector);
      if (!button) return null;
      const restore = rememberHome(button);
      button.setAttribute('aria-label', label);
      return { button, restore };
    }).filter(Boolean);
    searchbar.append($('#map-a-search-trigger'), actions);
    if (!modeButton) {
      const brand = document.createElement('span');
      brand.className = 'ios-map-mode-toggle';
      const icon = document.createElement('img');
      icon.src = 'mode-icon-iekei.png';
      icon.alt = '家系ラーメンmap';
      brand.append(icon);
      searchbar.prepend(brand);
    }
    let headerOnMap;
    function syncHeaderControls(active) {
      if (headerOnMap === active) return;
      headerOnMap = active;
      if (active) {
        if (modeButton) {
          modeButton.className = 'ios-map-mode-toggle';
          modeButton.removeAttribute('style');
          modeButton.replaceChildren();
          const icon = document.createElement('img');
          icon.src = `mode-icon-${Object.hasOwn(modeNames, mode) ? mode : 'mixed'}.png`;
          icon.alt = '';
          icon.setAttribute('aria-hidden', 'true');
          modeButton.append(icon);
          modeButton.setAttribute('aria-label', `現在の表示：${modeNames[mode] || '統合'}。表示するラーメンを切り替える`);
          searchbar.prepend(modeButton);
        }
        headerActions.forEach(({button}) => actions.append(button));
      } else {
        if (modeButton) {
          restoreModeHome();
          modeButton.className = originalMode.className;
          if (originalMode.style === null) modeButton.removeAttribute('style');
          else modeButton.setAttribute('style', originalMode.style);
          modeButton.innerHTML = originalMode.html;
          if (originalMode.label === null) modeButton.removeAttribute('aria-label');
          else modeButton.setAttribute('aria-label', originalMode.label);
        }
        headerActions.forEach(({restore}) => restore());
      }
    }
    const chips = document.createElement('div');
    chips.className = 'ios-map-chips';
    const newButton = makeButton('ios-map-new-toggle', '新店舗だけを地図に表示', '新店舗', () => window.toggleMapDiscoveryNewOnly?.());
    const lineageRail = document.createElement('div');
    lineageRail.className = 'ios-map-lineage-rail';
    lineageRail.setAttribute('role', 'group');
    lineageRail.setAttribute('aria-label', '新店舗・系統で絞り込み。横にスクロール、系統は複数選択できます');
    const allLineages = makeButton('ios-map-lineage-all', '全系統を表示', '全系統', () => window.showAllMobileMapLineages?.());
    let lineageSignature = '';
    let queuedChipOffset = null;
    function syncLineageChips() {
      const filters = window.getMobileMapLineageFilters?.() || [];
      const signature = JSON.stringify(filters.map(({value,label,color}) => [value,label,color]));
      if (signature !== lineageSignature) {
        lineageSignature = signature;
        queuedChipOffset = null;
        lineageRail.replaceChildren(newButton, ...filters.map(filter => {
          const button = makeButton('ios-map-lineage-chip', '', '', () => window.toggleMobileMapLineage?.(filter.value));
          button.dataset.lineage = filter.value;
          button.style.setProperty('--lineage-color', filter.color);
          const dot = document.createElement('span');
          dot.className = 'ios-map-lineage-dot';
          dot.setAttribute('aria-hidden', 'true');
          button.append(dot, document.createTextNode(filter.label));
          return button;
        }), allLineages);
      }
      const allActive = window.getMobileMapCategoryMode?.() === 'all';
      allLineages.classList.toggle('is-active', allActive);
      allLineages.setAttribute('aria-pressed', String(allActive));
      allLineages.setAttribute('aria-label', allActive ? '全系統を表示。選択中。初期設定に戻す' : '全系統を表示');
      const lineageButtons = lineageRail.querySelectorAll('.ios-map-lineage-chip');
      filters.forEach((filter, index) => {
        const button = lineageButtons[index];
        button.classList.toggle('is-active', filter.selected);
        button.setAttribute('aria-pressed', String(filter.selected));
        button.setAttribute('aria-label', `${filter.label}。${filter.selected ? '選択中。解除する' : 'この系統を表示'}`);
      });
    }
    const chipStrip = document.createElement('div');
    chipStrip.className = 'ios-map-chip-strip';
    function scrollLineageChips(direction) {
      const buttons = Array.from(lineageRail.children);
      const first = buttons[0];
      if (!first) return;
      const start = first.getBoundingClientRect().left;
      const offsets = buttons.map(button => button.getBoundingClientRect().left - start);
      const from = queuedChipOffset ?? lineageRail.scrollLeft;
      const end = lineageRail.scrollWidth - lineageRail.clientWidth;
      if (desktop && duoList && (direction > 0 ? end - from <= 1 : from <= 1)) return;
      if (direction > 0) {
        const nextIndex = offsets.findIndex(offset => offset > from + 1);
        queuedChipOffset = nextIndex < 0 ? end : Math.min(end, offsets[Math.min(nextIndex + 1, offsets.length - 1)]);
      } else {
        const previous = offsets.filter(offset => offset < from - 1);
        queuedChipOffset = previous.at(-2) ?? 0;
      }
      lineageRail.scrollTo({
        left: queuedChipOffset,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    }
    const nextChips = makeButton('ios-map-chip-next', '右の系統ボタンを表示', '›', () => scrollLineageChips(1));
    const previousChips = desktop
      ? makeButton('desktop-map-chip-prev', '左の系統ボタンを表示', '‹', () => scrollLineageChips(-1))
      : null;
    function syncChipOverflow() {
      if (queuedChipOffset !== null && Math.abs(lineageRail.scrollLeft - queuedChipOffset) <= 1) {
        queuedChipOffset = null;
      }
      const maxOffset = lineageRail.scrollWidth - lineageRail.clientWidth;
      const hasMore = lineageRail.clientWidth > 0 && maxOffset - lineageRail.scrollLeft > 1;
      chipStrip.classList.toggle('has-more', hasMore);
      if (previousChips) {
        const desktopList = desktop && duoList;
        chipStrip.classList.toggle('has-overflow', desktopList && lineageRail.clientWidth > 0 && maxOffset > 1);
        previousChips.setAttribute('aria-disabled', String(lineageRail.scrollLeft <= 1));
        if (desktopList) nextChips.setAttribute('aria-disabled', String(!hasMore));
        else nextChips.removeAttribute('aria-disabled');
      }
    }
    lineageRail.addEventListener('scroll', syncChipOverflow, { passive: true });
    function clearQueuedChipOffset() { queuedChipOffset = null; }
    lineageRail.addEventListener('pointerdown', clearQueuedChipOffset, { passive: true });
    lineageRail.addEventListener('wheel', clearQueuedChipOffset, { passive: true });
    new ResizeObserver(() => {
      clearQueuedChipOffset();
      syncChipOverflow();
    }).observe(lineageRail);
    if (previousChips) chipStrip.append(previousChips);
    chipStrip.append(lineageRail, nextChips);
    chips.append($('#map-a-open-toggle'), chipStrip);
    const tools = document.createElement('div');
    tools.className = 'ios-map-tools';
    tools.append($('#map-a-adjust-trigger'));
    topControls.append(searchbar, chips);
    const inMobileTwitter = web && document.documentElement.matches('.mobile-web-map.twitter-browser');
    if (inMobileTwitter && /iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      document.documentElement.classList.add('ios-twitter-browser');
    }
    const storePrompt = inMobileTwitter ? $('#play-store-prompt') : null;
    if (storePrompt) {
      const storeLink = storePrompt.querySelector('a');
      const android = document.documentElement.classList.contains('android-web-browser');
      const storeName = android ? 'Google Play' : 'App Store';
      if (!android) {
        const appId = $('meta[name="apple-itunes-app"]').content.match(/app-id=(\d+)/)[1];
        storeLink.href = 'https://apps.apple.com/jp/app/id' + appId;
        const badge = storeLink.querySelector('img');
        badge.src = 'https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/ja-jp?size=250x83';
        badge.alt = 'App Storeからダウンロード';
        storePrompt.querySelector('.play-store-prompt-title').textContent = 'App Store版があります';
        storePrompt.classList.add('is-app-store');
      }
      storePrompt.classList.add('ios-map-store-prompt');
      storePrompt.setAttribute('aria-label', 'アプリ版のご案内');
      storeLink.setAttribute('aria-label', storeName + 'でアプリ版を見る');
      storePrompt.querySelector('button').setAttribute('aria-label', 'アプリ版の案内を閉じる');
      topControls.append(storePrompt);
      showStorePromptIfEligible(storePrompt);
    }
    // Banners follow the filter row and leave room for the layer button.
    const announcement = $('#map-announcement-banner');
    if (announcement) topControls.append(announcement);
    const banners = [storePrompt, announcement].filter(Boolean);
    if (banners.length) {
      const bannerObserver = new ResizeObserver(() => {
        const bannerHeight = banner => banner && !banner.hidden ? banner.getBoundingClientRect().height + 8 : 0;
        const storeHeight = bannerHeight(storePrompt);
        const htmlStyle = document.documentElement.style;
        htmlStyle.setProperty('--ios-map-store-prompt-height', storeHeight + 'px');
        htmlStyle.setProperty('--ios-map-announcement-height', (storeHeight + bannerHeight(announcement)) + 'px');
      });
      banners.forEach(banner => bannerObserver.observe(banner));
    }
    topControls.append(tools);
    const viewSwitch = document.createElement('div');
    viewSwitch.className = 'ios-duo-map-view';
    viewSwitch.setAttribute('role', 'group');
    viewSwitch.setAttribute('aria-label', '地図の店舗表示');
    const viewToggle = makeButton('', 'カード表示に切り替える', 'カード', () => {
      duoView = duoView === 'list' ? 'card' : 'list';
      updateWideLayout();
    });
    viewSwitch.append(viewToggle);
    root.append(viewSwitch);
    root.prepend(topControls);
    let mapGestureActive = false;
    let restoreControlsTimer = 0;
    function restoreMapControls() {
      clearTimeout(restoreControlsTimer);
      document.documentElement.classList.remove('ios-map-gesture-active');
      document.documentElement.classList.remove('ios-map-interacting');
      chips.inert = false;
      tools.inert = false;
      sheet.inert = false;
      root.querySelector('.map-a-layer-control').inert = false;
      $('#map-a-location-trigger').inert = false;
      chips.removeAttribute('aria-hidden');
      document.dispatchEvent(new Event('ios-map-layout-change'));
      document.dispatchEvent(new Event('ios-map-controls-restored'));
    }
    window.isIOSMapGestureActive = () => mapGestureActive;
    window.beginIOSMapInteraction = () => {
      window.closeMapLayerPanel?.();
      listOpeningFocus = false;
      mapGestureActive = true;
      document.documentElement.classList.add('ios-map-gesture-active');
      clearTimeout(restoreControlsTimer);
      document.documentElement.classList.add('ios-map-interacting');
      chips.inert = true;
      tools.inert = true;
      sheet.inert = true;
      root.querySelector('.map-a-layer-control').inert = true;
      $('#map-a-location-trigger').inert = true;
      chips.setAttribute('aria-hidden', 'true');
      document.dispatchEvent(new Event('ios-map-layout-change'));
    };
    window.endIOSMapInteraction = () => {
      mapGestureActive = false;
      document.documentElement.classList.remove('ios-map-gesture-active');
      clearTimeout(restoreControlsTimer);
      restoreControlsTimer = setTimeout(restoreMapControls, 500);
    };
    window.restoreIOSMapControls = () => {
      if (mapGestureActive) return false;
      restoreMapControls();
      return true;
    };
    new ResizeObserver(() => {
      document.dispatchEvent(new Event('ios-map-layout-change'));
    }).observe(topControls);
    const locationButton = $('#map-a-location-trigger');
    root.append(locationButton);
    dock.remove();

    const handle = makeButton('ios-map-sheet-handle', '店舗パネルを開閉。上下にドラッグもできます', '', () => {
      if (ignoreClick) { ignoreClick = false; return; }
      setSnap(snap === 'peek' ? 'card' : usesLargeMapLayout() || snap === 'full' ? 'peek' : 'full', { remember: true });
    });
    handle.innerHTML = '<span aria-hidden="true"></span>';
    const head = sheet.querySelector('.map-a-card-head');
    const listToggle = makeButton('ios-map-sheet-list-toggle', '店舗を一覧で表示', '一覧 ⌃', () => setSnap(snap === 'full' ? preferredCardSize : 'full'));
    head.append(listToggle);
    let duoListDrag = null;
    let ignoreDuoHandleClick = false;
    const stowToggle = makeButton('ios-duo-list-stow', '店舗リストを下にしまう', '', event => {
      if (ignoreDuoHandleClick && event.detail !== 0) return;
      toggleDuoListStow();
    });
    head.append(stowToggle);
    function toggleDuoListStow() {
      duoListStowed = !duoListStowed;
      listOpeningFocus = !duoListStowed;
      syncDuoListStow();
      scheduleSync();
    }
    function syncDuoListStow() {
      const stowed = duoList && duoListStowed;
      sheet.classList.toggle('is-duo-stowed', stowed);
      stowToggle.setAttribute('aria-label', stowed ? '店舗リストを開く' : '店舗リストを下にしまう');
      stowToggle.setAttribute('aria-expanded', String(!stowed));
      list.inert = stowed || snap !== 'full';
      list.setAttribute('aria-hidden', String(stowed || snap !== 'full'));
    }
    stowToggle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !event.isPrimary) return;
      ignoreDuoHandleClick = false;
      duoListDrag = { id: event.pointerId, y: event.clientY, height: sheet.offsetHeight, start: performance.now(), moved: false };
      stowToggle.setPointerCapture(event.pointerId);
    });
    stowToggle.addEventListener('pointermove', event => {
      if (duoListDrag?.id !== event.pointerId) return;
      const dy = event.clientY - duoListDrag.y;
      if (!duoListDrag.moved && Math.abs(dy) < 6) return;
      duoListDrag.moved = true;
      sheet.classList.add('is-duo-list-dragging');
      sheet.style.setProperty('--duo-list-drag-height', `${duoListDrag.height - dy}px`);
    });
    function finishDuoListDrag(event) {
      if (duoListDrag?.id !== event.pointerId) return;
      const { moved, y, start } = duoListDrag;
      duoListDrag = null;
      if (!moved) return;
      ignoreDuoHandleClick = true;
      const travel = (event.clientY - y) * (duoListStowed ? -1 : 1);
      const speed = travel / Math.max(1, performance.now() - start);
      if (event.type === 'pointerup' && (travel >= 56 || (travel >= 16 && speed >= 0.5))) {
        toggleDuoListStow();
      }
      sheet.classList.remove('is-duo-list-dragging');
      sheet.style.removeProperty('--duo-list-drag-height');
      syncDuoListStow();
    }
    for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      stowToggle.addEventListener(eventName, finishDuoListDrag);
    }
    sheet.prepend(handle);
    sheet.setAttribute('role', 'region');
    sheet.setAttribute('aria-label', '地図の店舗。折りたたみ、カード、一覧に切り替えできます');
    const list = document.createElement('div');
    list.className = 'ios-map-shop-list';
    sheet.append(list);
    const peek = document.createElement('div');
    peek.className = 'ios-map-peek-card';
    peek.setAttribute('role', 'group');
    // Each compact view lives inside the existing rail card. The rail owns both
    // horizontal swiping and selection, so expanded/compact order cannot diverge.
    const peekDetail = makeButton('ios-map-peek-detail', '選択中のお店の詳細を表示', '', () => {});
    peekDetail.dataset.cardAction = 'focus';
    const peekFirstRow = document.createElement('span');
    peekFirstRow.className = 'ios-map-peek-title-row';
    const peekName = document.createElement('strong');
    peekName.className = 'map-a-card-name';
    const peekStatus = document.createElement('span');
    peekStatus.className = 'ios-map-peek-status map-a-chip is-status';
    const peekDistance = document.createElement('span');
    peekDistance.className = 'ios-map-peek-distance map-a-card-distance';
    peekFirstRow.append(peekName, peekDistance);
    const peekMeta = document.createElement('span');
    peekMeta.className = 'ios-map-peek-meta';
    const peekCategory = document.createElement('span');
    peekCategory.className = 'ios-map-peek-category map-a-chip is-category';
    const peekHours = document.createElement('span');
    peekHours.className = 'ios-map-peek-hours';
    peekMeta.append(peekCategory, peekStatus, peekHours);
    peekDetail.append(peekFirstRow, peekMeta);
    const peekActions = document.createElement('span');
    peekActions.className = 'ios-map-peek-actions';
    const makePeekLink = (kind, label, svg) => {
      const link = document.createElement('a');
      link.className = `ios-map-peek-action map-a-card-action is-${kind}`;
      link.dataset.cardAction = kind;
      link.setAttribute('aria-label', label);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.innerHTML = svg;
      link.hidden = true;
      return link;
    };
    const peekMore = makeButton('ios-map-peek-action is-detail', 'お店の詳細を表示', '', () => {});
    const peekMoreLabel = document.createElement('span');
    peekMoreLabel.textContent = '詳細';
    peekMore.append(peekMoreLabel);
    peekMore.dataset.cardAction = 'detail';
    const peekMap = makePeekLink('map', 'Googleマップで開く', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/></svg>');
    const listXIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.2 3h2.9l-6.4 7.3L22 21h-5.7l-4.5-5.9L6.7 21H3.8l6.6-7.6L3.4 3h5.9l4.1 5.4L18.2 3Zm-1 16.1h1.6L8.4 4.8H6.7l10.5 14.3Z"/></svg>';
    peekActions.append(peekMore, peekMap);
    peek.append(peekDetail, peekActions);
    // Keep this as a detached template; compact cards reuse the original rail.
    list.addEventListener('click', event => {
      const detail = event.target.closest('[data-duo-shop-detail]');
      if (detail) {
        window.openPublicShopPage?.(detail.dataset.duoShopDetail);
        return;
      }
      const row = event.target.closest('[data-ios-map-shop]');
      if (!row) return;
      listOpeningFocus = false;
      const shopId = row.dataset.iosMapShop;
      if (!wideLayout && !duoList) setSnap(preferredCardSize);
      if (duoList) window.openIOSMapShopDetail?.(shopId);
      window.selectDiscoveryShopFromMap?.(shopId, { centerBesideList: duoList });
    });
    $('#map-a-search-results')?.addEventListener('click', event => {
      if (!event.target.closest('[data-map-a-show-results]')) return;
      window.showMapDiscoverySearchResultsOnMap?.();
    });
    $('#map-a-search-results')?.addEventListener('click', event => {
      if (event.target.closest('[data-map-a-shop-result], [data-map-a-show-results]')) setSnap(preferredCardSize);
    }, true);

    // Reuse the app's map icon, while keeping the mode indicator in the search bar.
    const mapTabIcon = $('.bottom-nav [data-tab="map"] svg');
    if (mapTabIcon) mapTabIcon.innerHTML = '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 3v15M15 6v15" stroke-width="1.8"/>';

    // Navigation stays together; the existing one-tap nearby action sits beside it.
    // Moving the original buttons retains their tab state and location handlers.
    const navigation = $('.bottom-nav');
    const bottomDock = inMobileTwitter ? document.createElement('div') : null;
    const restoreCardHome = bottomDock && rememberHome(sheet);
    const restoreNavigationHome = bottomDock && rememberHome(navigation);
    if (bottomDock) {
      bottomDock.className = 'mobile-web-map-bottom';
      bottomDock.hidden = true;
      root.append(bottomDock);
    }

    function syncBottomDock(active) {
      if (!bottomDock) return;
      const docked = active && !usesLargeMapLayout();
      if (docked === !bottomDock.hidden) return;
      bottomDock.hidden = !docked;
      if (docked) {
        bottomDock.append(locationButton, sheet, navigation);
      } else {
        root.append(locationButton);
        restoreCardHome();
        restoreNavigationHome();
      }
      if (snap === 'full' && !drag) setSnap(snap);
    }
    const tabs = document.createElement('div');
    tabs.className = 'ios-map-nav-tabs';
    tabs.setAttribute('role', 'navigation');
    tabs.setAttribute('aria-label', 'メインタブ');
    const nowAction = $('#btn-nearby-center');
    for (const tab of navigation.querySelectorAll('[data-tab]')) {
      const label = tab.textContent.trim();
      tab.setAttribute('aria-label', label);
      if (web) tab.title = label;
      tabs.append(tab);
    }
    navigation.append(tabs, nowAction);
    // iOS 26 draws and operates the tab control in UIKit. Keep these buttons as
    // the single source of tab actions, without duplicate accessibility targets.
    if (document.documentElement.classList.contains('ios-native-tabs')) {
      tabs.inert = true;
      tabs.setAttribute('aria-hidden', 'true');
    }
    nowAction.setAttribute('aria-label', '今から。現在地の近くで営業中のお店を探す');
    nowAction.addEventListener('click', () => {
      setSnap(preferredCardSize);
      scheduleSync();
    }, true);
    navigation.setAttribute('aria-label', '画面切り替えと今から店探し');
    new ResizeObserver(() => {
      document.dispatchEvent(new Event('ios-map-layout-change'));
    }).observe(navigation);

    if (bottomDock) {
      new ResizeObserver(() => {
        if (!bottomDock.hidden && snap === 'full' && !drag) setSnap(snap);
      }).observe(root);
    }

    if (web && document.documentElement.matches('.android-web-browser.mobile-web-map:not(.twitter-browser)')) {
      let reserve = 0;
      let frame = 0;
      function scheduleNavReserve() {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const html = document.documentElement;
          if (!html.matches('.ios-map-active:not(.ios-large-map)')) return;
          const mapBounds = root.getBoundingClientRect();
          const navBounds = navigation.getBoundingClientRect();
          if (!mapBounds.height || !navBounds.height) return;
          const measured = Math.max(0, Math.ceil(mapBounds.bottom - navBounds.top));
          if (measured === reserve) return;
          reserve = measured;
          html.style.setProperty('--mobile-web-measured-nav-reserve', reserve + 'px');
          if (snap === 'full' && !drag) setSnap(snap);
        });
      }
      const resizeObserver = new ResizeObserver(scheduleNavReserve);
      resizeObserver.observe(root);
      resizeObserver.observe(navigation);
      window.addEventListener('resize', scheduleNavReserve);
      window.addEventListener('pageshow', scheduleNavReserve);
      window.visualViewport?.addEventListener('resize', scheduleNavReserve);
      window.visualViewport?.addEventListener('scroll', scheduleNavReserve);
      document.addEventListener('ios-map-layout-change', scheduleNavReserve);
    }

    function setSnap(next, { remember = false } = {}) {
      if (!['peek', 'card', 'full'].includes(next)) return;
      if (duoList || wideLayout) next = 'full';
      else if (usesLargeMapLayout() && next === 'full') next = 'card';
      if (remember && next !== 'full' && next !== preferredCardSize) {
        preferredCardSize = next;
        try { localStorage.setItem(cardSizeKey, preferredCardSize); } catch (_) {}
      }
      snap = next;
      sheet.dataset.iosSnap = snap;
      sheet.classList.remove('is-ios-dragging');
      root.style.setProperty('--ios-map-sheet-height', sizes()[snap] + 'px');
      document.documentElement.style.setProperty('--ios-map-sheet-height', sizes()[snap] + 'px');
      listToggle.textContent = snap === 'full' ? 'カード ⌄' : '一覧 ⌃';
      listToggle.setAttribute('aria-label', snap === 'full' ? '店舗カードに戻す' : '店舗を一覧で表示');
      listToggle.setAttribute('aria-expanded', String(snap === 'full'));
      handle.setAttribute('aria-expanded', String(snap !== 'peek'));
      // Prevent keyboard focus from entering cards that are covered by the collapsed sheet.
      const rail = $('#map-a-card-rail');
      rail.inert = snap === 'full';
      rail.setAttribute('aria-hidden', String(snap === 'full'));
      list.inert = snap !== 'full';
      list.setAttribute('aria-hidden', String(snap !== 'full'));
      syncDuoListStow();
      const compactData = window.getIOSMapDiscoveryState?.();
      if (compactData) {
        if (snap === 'full') renderList(compactData);
        renderCompactCards(compactData);
      }
      window.refreshIOSMapViewportSummary?.();
      document.dispatchEvent(new Event('ios-map-layout-change'));
    }

    function renderDistance(element, shop) {
      element.replaceChildren();
      element.title = shop?.distanceLabel || '';
      element.setAttribute('aria-label', shop?.distanceLabel || '');
      if (shop?.distanceFallback && shop.distance) {
        const origin = document.createElement('small');
        origin.className = 'map-a-distance-origin';
        origin.textContent = '地図中心から';
        element.append(origin);
      }
      const value = document.createElement('span');
      value.textContent = shop?.distance || '';
      element.append(value);
    }

    function renderList(data) {
      if (snap !== 'full' || (duoList && document.body.classList.contains('shop-detail-open'))) return;
      const signature = JSON.stringify([duoList, data.total, data.rows]);
      if (signature !== listSignature) {
        const previousScrollTop = list.scrollTop;
        listSignature = signature;
        const rows = document.createDocumentFragment();
        for (const shop of data.rows) {
          const row = makeButton('ios-map-shop-row', `${shop.name}を地図で選択`, '', () => {});
          row.dataset.iosMapShop = shop.id;
          row.style.setProperty('--ios-map-shop-color', shop.color);
          const copy = document.createElement('span');
          copy.className = 'ios-map-shop-copy';
          const firstLine = document.createElement('span');
          firstLine.className = 'ios-map-shop-title';
          const name = document.createElement('strong');
          name.textContent = shop.name;
          const meta = document.createElement('small');
          meta.className = 'ios-map-shop-meta';
          const category = document.createElement('span');
          category.className = 'ios-map-shop-category';
          category.textContent = shop.category;
          const status = document.createElement('span');
          status.className = 'ios-map-shop-status';
          status.classList.toggle('is-open', shop.status === '営業中');
          status.classList.toggle('is-scheduled', shop.status === '営業予定');
          status.classList.toggle('is-soon', shop.status === '閉店間近');
          status.classList.toggle('is-closed', !['営業中', '営業予定', '閉店間近'].includes(shop.status));
          status.textContent = shop.status;
          meta.append(category, status);
          if (!duoList && shop.isNew) { const badge = document.createElement('span'); badge.textContent = '新店舗'; meta.append(badge); }
          const distance = document.createElement('span');
          distance.className = 'ios-map-shop-distance';
          if (duoList && window.ANDROID_MAP_DISCOVERY) {
            distance.title = shop.distanceLabel || '';
            distance.textContent = shop.distanceFallback && shop.distance
              ? `地図中心から ${shop.distance}`
              : shop.distance || '';
          } else {
            renderDistance(distance, shop);
          }
          firstLine.append(name);
          if (duoList) firstLine.append(distance);
          const hours = document.createElement('small');
          hours.className = 'ios-map-shop-hours';
          hours.textContent = shop.hours;
          hours.hidden = !shop.hours;
          copy.append(firstLine, meta, hours);
          if (duoList) {
            category.classList.add('map-a-chip', 'is-category');
            category.classList.toggle('is-original', shop.category === 'オリジナル');
            status.classList.add('map-a-chip', 'is-status');
            const context = document.createElement('span');
            context.className = 'ios-duo-shop-context';
            if (shop.originLabel) {
              const origin = document.createElement('span');
              origin.className = 'map-a-chip is-origin';
              origin.textContent = shop.originLabel;
              origin.title = `出身店 ${shop.originLabel}`;
              context.append(origin);
            }
            const area = document.createElement('span');
            area.className = 'map-a-card-area-inline';
            area.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
            const areaLabel = document.createElement('span');
            areaLabel.textContent = shop.area;
            area.title = shop.area;
            area.append(areaLabel);
            context.append(area);
            meta.append(context);
            const schedule = document.createElement('span');
            schedule.className = 'ios-duo-shop-schedule';
            schedule.append(status, hours);
            copy.append(schedule);
            name.title = shop.name;
            hours.title = shop.hours;
          }
          row.append(copy);
          const photoURLs = duoList ? shop.photoURLs : [shop.photoURL].filter(Boolean);
          if (photoURLs.length) {
            const photos = document.createElement('span');
            photos.className = 'ios-map-shop-photos';
            row.append(photos);
            for (const url of photoURLs) {
              const photo = document.createElement('img');
              photo.className = 'ios-map-shop-photo';
              photo.alt = `${shop.name}の投稿写真`;
              photo.loading = 'lazy';
              photo.addEventListener('error', () => {
                photo.remove();
                if (!photos.childElementCount) photos.remove();
                window.removeIOSMapShopPhoto?.(shop.id, url);
              }, { once: true });
              photo.src = url;
              photos.append(photo);
            }
          }
          if (!duoList) row.append(distance);
          if (duoList) {
            const entry = document.createElement('div');
            entry.className = 'ios-duo-shop-entry';
            entry.style.setProperty('--ios-map-shop-color', shop.color);
            const actions = document.createElement('div');
            actions.className = 'ios-duo-shop-actions';
            for (const [kind, url, label, icon] of [
              ['x', shop.xURL, '公式Xを開く', listXIcon],
              ['map', shop.mapURL, 'Googleマップで開く', peekMap.innerHTML]
            ]) {
              if (!url) continue;
              const link = makePeekLink(kind, label, icon);
              link.classList.remove('ios-map-peek-action');
              link.href = url;
              link.hidden = false;
              actions.append(link);
            }
            const detail = makeButton('ios-duo-shop-detail map-a-card-action is-detail', `${shop.name}の詳細を開く`, '詳細', () => {});
            detail.dataset.duoShopDetail = shop.id;
            actions.append(detail);
            entry.append(row, actions);
            rows.append(entry);
          } else {
            rows.append(row);
          }
        }
        if (data.total > data.rows.length || !data.rows.length) {
          const footer = document.createElement('p');
          footer.className = 'ios-map-list-note';
          footer.textContent = !data.rows.length
            ? '条件に合うお店がありません。絞り込み条件を変更してください。'
            : duoList ? '地図を動かすと候補が更新されます。'
            : `カードと同じ${data.rows.length}件を表示しています。地図を動かすと候補が更新されます。`;
          rows.append(footer);
        }
        list.replaceChildren(rows);
        list.scrollTop = previousScrollTop;
      }
      const selection = String(data.selectedId ?? '');
      let activeEntry;
      for (const row of list.querySelectorAll('[data-ios-map-shop]')) {
        const selected = row.dataset.iosMapShop === selection;
        row.classList.toggle('is-selected', selected);
        row.setAttribute('aria-pressed', String(selected));
        if (duoList) {
          if (selected) activeEntry = row.parentElement;
        }
      }
      if (duoList && activeEntry && selection !== lastDuoSelection) {
        const rowRect = activeEntry.getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        if (listRect.height < rowRect.height) return;
        lastDuoSelection = selection;
        if (rowRect.top < listRect.top) list.scrollTop += rowRect.top - listRect.top;
        else if (rowRect.bottom > listRect.bottom) list.scrollTop += rowRect.bottom - listRect.bottom;
      }
    }

    let compactFitScheduled = false;
    const compactTextMeasure = document.createElement('canvas').getContext('2d');
    function scheduleCompactHoursFit() {
      if (compactFitScheduled) return;
      compactFitScheduled = true;
      requestAnimationFrame(() => {
        compactFitScheduled = false;
        if (snap !== 'peek') return;
        for (const hours of sheet.querySelectorAll('.ios-map-peek-hours')) {
          const meta = hours.parentElement;
          const width = meta.clientWidth;
          if (!width || !hours.textContent) continue;
          const fitKey = `${width}|${meta.textContent}`;
          if (hours.dataset.fitKey === fitKey) continue;
          hours.dataset.fitKey = fitKey;
          // Measure at the original size, so fitting is stable when the card widens again.
          const style = getComputedStyle(hours);
          const baseSize = parseFloat(getComputedStyle(meta).fontSize);
          compactTextMeasure.font = `${style.fontWeight} ${baseSize}px ${style.fontFamily}`;
          const natural = compactTextMeasure.measureText(hours.textContent).width;
          const siblings = [...meta.children].filter(node => node !== hours && !node.hidden);
          const gap = parseFloat(getComputedStyle(meta).columnGap) || 0;
          const remaining = width - siblings.reduce((sum, node) => sum + node.getBoundingClientRect().width, 0) - siblings.length * gap;
          // Keep badges intact. Very long split hours get their own line rather than microscopic text.
          const wrapped = remaining < natural * 8 / baseSize;
          hours.classList.toggle('is-wrapped', wrapped);
          const available = wrapped ? width : remaining;
          const size = Math.min(baseSize, Math.max(8, Math.floor((available - 1) / natural * baseSize * 10) / 10));
          hours.style.fontSize = `${size}px`;
          hours.style.whiteSpace = wrapped && natural * size / baseSize > width ? 'normal' : '';
        }
      });
    }
    let compactRailWidth = 0;
    new ResizeObserver(entries => {
      const width = entries[0].contentRect.width;
      if (width !== compactRailWidth) { compactRailWidth = width; scheduleCompactHoursFit(); }
    }).observe($('#map-a-card-rail'));

    function renderCompactCards(data) {
      const rail = $('#map-a-card-rail');
      if (snap !== 'peek') {
        for (const compact of rail.querySelectorAll('.ios-map-peek-card:not([aria-hidden="true"])')) {
          compact.inert = true;
          compact.setAttribute('aria-hidden', 'true');
        }
        return;
      }
      const rows = new Map(data.rows.map(shop => [String(shop.id), shop]));
      for (const host of rail.querySelectorAll('.map-a-card, .map-a-empty-card')) {
        const shop = rows.get(host.dataset.shopId);
        let compact = host.querySelector('.ios-map-peek-card');
        if (!compact) {
          compact = peek.cloneNode(true);
          if (host.classList.contains('map-a-empty-card')) host.replaceChildren();
          host.append(compact);
        }
        const active = !shop || String(shop.id) === String(data.selectedId);
        const renderKey = JSON.stringify([shop, active, snap, data.nowPhase]);
        if (compact.dataset.renderKey === renderKey && compact.getAttribute('aria-hidden') === 'false') continue;
        compact.dataset.renderKey = renderKey;
        compact.classList.toggle('ios-map-peek-summary', active);
        compact.inert = snap !== 'peek';
        compact.setAttribute('aria-hidden', String(snap !== 'peek'));
        compact.setAttribute('aria-label', shop ? `${active ? '選択中のお店' : 'お店'}：${shop.name}` : '選択中のお店');
        const name = compact.querySelector('.map-a-card-name');
        const status = compact.querySelector('.ios-map-peek-status');
        const distance = compact.querySelector('.ios-map-peek-distance');
        const category = compact.querySelector('.ios-map-peek-category');
        const hours = compact.querySelector('.ios-map-peek-hours');
        const meta = compact.querySelector('.ios-map-peek-meta');
        const detail = compact.querySelector('.ios-map-peek-detail');
        name.textContent = shop?.name || (data.nowPhase === 'loading' ? '近くのお店を探しています…' : '条件に合うお店がありません');
        status.textContent = shop?.status || '';
        renderDistance(distance, shop);
        distance.hidden = !shop;
        status.hidden = !shop;
        status.classList.toggle('is-open', ['営業中', '営業予定'].includes(shop?.status));
        status.classList.toggle('is-soon', shop?.status === '閉店間近');
        status.classList.toggle('is-closed', !['営業中', '営業予定', '閉店間近'].includes(shop?.status));
        category.textContent = shop?.category || '';
        category.hidden = !shop;
        hours.textContent = shop?.hours || '';
        hours.title = shop?.hours || '';
        detail.disabled = !shop;
        const more = compact.querySelector('.is-detail');
        more.disabled = !shop;
        more.setAttribute('aria-label', shop ? `${shop.name}の詳細を表示` : 'お店の詳細を表示');
        detail.setAttribute('aria-label', shop ? `${shop.name}の詳細を表示。${shop.distanceLabel}。${shop.status}。${shop.category}。${shop.hours}` : name.textContent);
        for (const [selector, url] of [['.is-map', shop?.mapURL]]) {
          const link = compact.querySelector(selector);
          link.hidden = !url;
          if (url) link.href = url;
          else link.removeAttribute('href');
        }
      }
      scheduleCompactHoursFit();
    }

    function sync() {
      scheduled = false;
      const mapTabActive = !!$('#tab-map.active');
      const active = mapTabActive && !document.body.classList.contains('shop-public-page-open') && document.documentElement.dataset.mapUi === 'a';
      document.documentElement.classList.toggle('ios-map-active', active);
      syncHeaderControls(active);
      syncBottomDock(active);
      syncLineageChips();
      syncChipOverflow();
      if (lastMapActive !== active) {
        lastMapActive = active;
        if (!active) { mapGestureActive = false; restoreMapControls(); }
        requestAnimationFrame(() => {
          if (active && lastMapActive) window.restoreVisibleMapCamera?.();
          document.dispatchEvent(new Event('ios-map-layout-change'));
        });
      }
      const data = window.getIOSMapDiscoveryState?.();
      if (data) {
        newButton.classList.toggle('is-active', data.newOnly);
        newButton.setAttribute('aria-pressed', String(data.newOnly));
        newButton.setAttribute('aria-label', data.newOnly ? '新店舗だけ表示中。解除する' : '新店舗だけを地図に表示');
        renderList(data);
        if (active && listOpeningFocus && !listOpeningFocusFrame &&
            (firstListShopPending || (data.selectedId && !data.locationCameraPending))) {
          listOpeningFocusFrame = requestAnimationFrame(() => {
            listOpeningFocusFrame = 0;
            if (!listOpeningFocus || !lastMapActive || !duoList || duoListStowed || mapGestureActive) return;
            if (firstListShopPending && window.openInitialDiscoveryShopList?.()) {
              firstListShopPending = false;
              listOpeningFocus = false;
              try { localStorage.setItem(firstListShopKey, '1'); } catch (_) {}
              return;
            }
            const current = window.getIOSMapDiscoveryState?.();
            if (!current?.selectedId || current.locationCameraPending) return;
            listOpeningFocus = false;
            window.revealIOSMapShop?.(current.selectedId, { centerBesideList: true });
          });
        }
        renderCompactCards(data);
        const loading = data.nowPhase === 'loading';
        const activeNow = data.nowPhase === 'active';
        nowAction.classList.toggle('is-loading', loading);
        nowAction.classList.toggle('is-now-active', activeNow);
        nowAction.setAttribute('aria-busy', String(loading));
        nowAction.setAttribute('aria-pressed', String(activeNow));
        nowAction.setAttribute('aria-label', loading ? '今から。現在地の近くを探しています' : activeNow ? '今から有効。現在地から近い営業中のお店を表示中' : '今から。現在地の近くで営業中のお店を探す');
        const label = nowAction.querySelector(':scope > span');
        if (label) label.textContent = loading ? '探しています' : '今から';
        if (lastNowPhase !== data.nowPhase) {
          lastNowPhase = data.nowPhase;
          window.refreshIOSMapViewportSummary?.();
        }
      }
    }
    function scheduleSync() { if (!scheduled) { scheduled = true; requestAnimationFrame(sync); } }
    document.addEventListener('mapdiscovery:list-pin-selected', () => {
      listOpeningFocus = false;
      duoListStowed = false;
      lastDuoSelection = null;
      syncDuoListStow();
      scheduleSync();
    });
    document.addEventListener('mapdiscovery:change', scheduleSync);
    document.addEventListener('mapdiscovery:photos-change', scheduleSync);
    new MutationObserver(scheduleSync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    document.querySelectorAll('.tab-content').forEach(tab => new MutationObserver(scheduleSync).observe(tab, { attributes: true, attributeFilter: ['class'] }));
    new MutationObserver(scheduleSync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-map-ui'] });
    let lastLargeMapLayout;
    function updateWideLayout(force = false) {
      const wasWide = wideLayout;
      const wasDuoList = duoList;
      const html = document.documentElement;
      if (window.ANDROID_MAP_DISCOVERY || web) {
        const sideLayout = androidSideQuery.matches;
        html.classList.toggle('ios-large-map', androidLargeQuery.matches && (!web || desktop || window.innerHeight >= 540));
        html.classList.toggle('ios-large-map-landscape', sideLayout);
      }
      const largeMap = usesLargeMapLayout();
      // Use the native window size while WebKit is still resizing.
      const sideLayout = html.classList.contains('ios-large-map-landscape');
      duoList = largeMap && duoView === 'list' && sideLayout;
      if (window.ANDROID_MAP_DISCOVERY || web) {
        html.classList.toggle('desktop-map-discovery', desktop && duoList);
        html.classList.toggle('ios-map-side-tabs', sideLayout && !(desktop && duoList));
      }
      if (web) syncChipOverflow();
      wideLayout = !largeMap && !!window.IOS_UNIFIED_APP && wideQuery.matches;
      const changed = wasWide !== wideLayout || wasDuoList !== duoList || lastLargeMapLayout !== largeMap;
      if (!changed && !force) return;
      lastLargeMapLayout = largeMap;
      html.classList.toggle('ios-map-wide', wideLayout);
      html.classList.toggle('ios-duo-map-list', duoList);
      viewToggle.textContent = duoList ? 'カード' : '一覧';
      viewToggle.setAttribute('aria-label', duoList ? 'カード表示に切り替える' : '一覧表示に切り替える');
      if (wasDuoList !== duoList) {
        listOpeningFocus = duoList;
        if (duoList) duoListStowed = false;
        duoListDrag = null;
        sheet.classList.remove('is-duo-list-dragging');
        sheet.style.removeProperty('--duo-list-drag-height');
        lastDuoSelection = null;
        window.restoreVisibleMapCamera?.();
      }
      setSnap(changed ? preferredCardSize : snap);
      scheduleSync();
    }
    window.addEventListener('resize', () => updateWideLayout(true));
    document.addEventListener('ios-map-layout-change', () => updateWideLayout());

    function startDrag(event) {
      if (event.button !== 0 || event.target.closest('.ios-map-sheet-step')) return;
      drag = { y: event.clientY, height: sheet.offsetHeight, dy: 0, time: performance.now(), pointerId: event.pointerId };
      handle.setPointerCapture(event.pointerId);
    }
    handle.addEventListener('pointerdown', startDrag);
    handle.addEventListener('pointermove', event => {
      if (!drag) return;
      drag.dy = event.clientY - drag.y;
      if (Math.abs(drag.dy) < 5) return;
      sheet.classList.add('is-ios-dragging');
      root.style.setProperty('--ios-map-sheet-height', Math.max(sizes().peek, Math.min(sizes().full, drag.height - drag.dy)) + 'px');
    });
    function endDrag(event, cancelled = false) {
      if (!drag) return;
      const moved = Math.abs(drag.dy) > 5;
      const levels = usesLargeMapLayout() ? ['peek', 'card'] : ['peek', 'card', 'full'];
      let next = snap;
      if (!cancelled && moved) {
        const velocity = drag.dy / Math.max(1, performance.now() - drag.time);
        next = Math.abs(velocity) > .5
          ? levels[Math.max(0, Math.min(2, levels.indexOf(snap) + (velocity < 0 ? 1 : -1)))]
          : levels.reduce((a, b) => Math.abs(sizes()[b] - sheet.offsetHeight) < Math.abs(sizes()[a] - sheet.offsetHeight) ? b : a);
      }
      drag = null;
      ignoreClick = moved;
      setSnap(next, { remember: moved && !cancelled && next !== snap });
      if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
      if (moved) setTimeout(() => { ignoreClick = false; }, 300);
    }
    handle.addEventListener('pointerup', event => endDrag(event));
    handle.addEventListener('pointercancel', event => endDrag(event, true));
    sheet.addEventListener('transitionend', event => {
      if (event.target !== sheet || event.propertyName !== 'height') return;
      // Count the map exposed after the sheet settles, rather than its old frame.
      window.refreshIOSMapViewportSummary?.();
      if (duoList) scheduleSync();
      document.dispatchEvent(new Event('ios-map-layout-change'));
    });

    if (!web && document.documentElement.dataset.mapUi !== 'a') window.setMapUiMode?.('a');
    updateWideLayout(true);
    sync();
    document.documentElement.classList.remove('mobile-map-booting');
    if (modeButton) showModeSwitchGuide(modeButton, searchbar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
