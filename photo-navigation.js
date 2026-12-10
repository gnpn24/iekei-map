/* Shared full-screen photo browsing and app back navigation (iOS / Android / web). */
(() => {
  'use strict';
  const mediaVisits = new Map();
  const originalCommunityDetail = window.showCommunityVisitDetail;
  let shopGallery = [];
  let items = [], index = 0, scale = 1, x = 0, y = 0, session = 0;
  let previousFocus, lastTap = 0, tapTimer, start, pinch, moved = false;
  const pointers = new Map();
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const safePhoto = value => /^(https?:|data:image\/|blob:|iekei-photo:)/i.test(String(value || '')) ? String(value) : '';
  const visitPhotos = v => (v.photo_urls?.length ? v.photo_urls : [v.photo_url]).map(safePhoto).filter(Boolean);
  const cache = () => typeof communityVisitCache === 'undefined' ? {} : communityVisitCache;
  window.registerMediaVisit = visit => { if (visit?.id) mediaVisits.set(String(visit.id), visit); };
  window.setShopMediaGallery = rows => { shopGallery = rows.slice(); rows.forEach(window.registerMediaVisit); };
  const flatten = rows => rows.flatMap(v => visitPhotos(v).map(src => ({ src, visit: v })));

  const style = document.createElement('style');
  style.textContent = `
    #ramen-photo-viewer{position:fixed;inset:0;z-index:50000;background:#000;color:#fff;display:none;overflow:hidden;isolation:isolate}
    #ramen-photo-viewer.active{display:block}body.media-viewer-open{overflow:hidden!important}
    body.media-viewer-open .bottom-nav,body.media-viewer-open .ios-native-tabs,body.media-viewer-open .map-a-now{visibility:hidden!important}
    #ramen-photo-stage{position:absolute;inset:0;display:grid;place-items:center;touch-action:none;overflow:hidden}
    #ramen-photo-image{display:block;width:100%;height:100%;max-width:none;object-fit:contain;user-select:none;-webkit-user-drag:none;pointer-events:none;will-change:transform}
    #ramen-photo-viewer button{font:inherit;color:inherit;cursor:pointer}
    .media-top{position:absolute;inset:0 0 auto;display:flex;align-items:center;gap:12px;padding:calc(var(--android-safe-area-top,env(safe-area-inset-top,0px)) + 12px) 16px 28px;background:linear-gradient(#000b,transparent);pointer-events:none}
    .media-top button,.media-bottom button{pointer-events:auto}.media-round{border:0;border-radius:50%;width:44px;height:44px;background:#252525d9;font-size:25px!important;flex-shrink:0}
    #ramen-photo-range{flex:1;font-size:13px;text-align:center}.media-bottom{position:absolute;inset:auto 0 0;padding:40px 20px calc(var(--android-safe-area-bottom,env(safe-area-inset-bottom,0px)) + 20px);background:linear-gradient(transparent,#000e);max-height:45%;overflow-y:auto;overscroll-behavior:contain}
    .media-author{display:flex;align-items:center;gap:9px;border:0;background:none;padding:0;font-weight:700}.media-author img{width:36px;height:36px;border-radius:50%;object-fit:cover}
    .media-shop{display:block;margin:10px 0 5px;padding:0;border:0;background:none;font-weight:700;text-align:left}.media-date{font-size:12px;color:#ccc}.media-copy{white-space:pre-wrap;line-height:1.55;font-size:14px;margin:8px 0 0}.media-copy:not(.expanded){display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
    .media-more{border:0;background:none;padding:7px 0;font-size:13px!important;color:#ddd!important}.media-arrow{position:absolute;top:48%;border:0;border-radius:50%;background:#222a;width:40px;height:44px;font-size:30px!important}.media-prev{left:8px}.media-next{right:8px}
    #ramen-photo-viewer.photo-only .media-chrome{visibility:hidden;pointer-events:none}
    body.media-viewer-open #feed-action-sheet-overlay{z-index:51000!important}body.media-viewer-open #custom-confirm-dialog{z-index:52000!important}
    #community-modal.visit-modal-mode{padding:0}#community-modal.visit-modal-mode .modal-content{width:100%;max-width:none!important;height:100%;max-height:none!important;border-radius:0!important}
    #ramen-photo-status{position:absolute;left:-9999px}
    @media(hover:none){.media-arrow{display:none}}
  `;
  document.head.append(style);
  const viewer = document.createElement('div');
  viewer.id = 'ramen-photo-viewer'; viewer.className = 'modal'; viewer.setAttribute('role','dialog'); viewer.setAttribute('aria-modal','true'); viewer.setAttribute('aria-label','投稿写真'); viewer.setAttribute('aria-hidden','true');
  viewer.innerHTML = `<div id="ramen-photo-stage"><img id="ramen-photo-image" alt="投稿写真" draggable="false"></div>
    <div class="media-top media-chrome"><button class="media-round" data-media="close" aria-label="写真を閉じる">←</button><span id="ramen-photo-range"></span><button class="media-round" data-media="menu" aria-label="投稿のその他の操作">⋯</button></div>
    <button class="media-arrow media-prev media-chrome" data-media="prev" aria-label="前の写真">‹</button><button class="media-arrow media-next media-chrome" data-media="next" aria-label="次の写真">›</button>
    <div class="media-bottom media-chrome" id="ramen-photo-info"></div><span id="ramen-photo-status" role="status" aria-live="polite"></span>`;
  document.body.append(viewer);
  const image = viewer.querySelector('img'), stage = viewer.querySelector('#ramen-photo-stage');
  const isOpen = () => viewer.classList.contains('active');
  function transform() {
    const fit = Math.min(stage.clientWidth / (image.naturalWidth || stage.clientWidth), stage.clientHeight / (image.naturalHeight || stage.clientHeight));
    const maxX = Math.max(0, ((image.naturalWidth || stage.clientWidth) * fit * scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, ((image.naturalHeight || stage.clientHeight) * fit * scale - stage.clientHeight) / 2);
    x = Math.max(-maxX, Math.min(maxX,x)); y = Math.max(-maxY, Math.min(maxY,y));
    image.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
  }
  function reset() { scale=1; x=y=0; pointers.clear(); pinch=null; clearTimeout(tapTimer); transform(); }
  function render() {
    const item=items[index]; if (!item) return;
    reset(); image.removeAttribute('src');
    if(item.src) image.src=item.src;
    else if(item.load){const activeSession=session;item.load().then(src=>{item.src=src;if(isOpen()&&session===activeSession&&items[index]===item)image.src=src;}).catch(()=>{if(items[index]===item)viewer.querySelector('#ramen-photo-status').textContent='写真を読み込めませんでした';});}
    image.alt=item.visit?.shopName ? `${item.visit.shopName}の投稿写真` : '投稿写真';
    const v=item.visit || {}, shop=typeof shops === 'undefined' ? null : shops.find(s => String(s.id)===String(v.shop_id));
    const name=v.shopName || shop?.name || '';
    viewer.querySelector('#ramen-photo-range').textContent=`${viewer.dataset.scope || '投稿写真'} · ${index+1} / ${items.length}`;
    viewer.querySelector('#ramen-photo-status').textContent=`${index+1}枚目、全${items.length}枚`;
    viewer.querySelector('[data-media="prev"]').disabled=index===0;
    viewer.querySelector('[data-media="next"]').disabled=index===items.length-1;
    const avatar=safePhoto(v.avatar_url || v.avatarUrl);
    const date=v.visited_at || v.visitedAt || '';
    const dateLabel=typeof formatDateTime === 'function' && date ? formatDateTime(date,v.date_precision || v.datePrecision) : '';
    const customize=[v.noodle_firmness || v.noodleFirmness,v.flavor_intensity || v.flavorIntensity,v.oil_amount || v.oilAmount].filter(Boolean).join(' / ');
    const copy=[v.order_text || v.order,v.options,customize,v.comment || v.memo].filter(Boolean).join('\n');
    viewer.querySelector('#ramen-photo-info').innerHTML=`${v.displayName ? `<button class="media-author" data-media="profile">${avatar ? `<img src="${esc(avatar)}" alt="">` : '🍜'}<span>${esc(v.displayName)}</span></button>` : ''}${name ? `<button class="media-shop" data-media="shop">${esc(name)}</button>` : ''}<div class="media-date">${esc(dateLabel)}</div><p class="media-copy">${esc(copy)}</p>${copy.length>72 ? '<button class="media-more" data-media="more">続きを読む</button>' : ''}`;
    viewer.querySelector('#ramen-photo-info').scrollTop=0;
    viewer.querySelector('[data-media="menu"]').hidden=!(v.id || item.ownMenu);
  }
  function open(nextItems, selected=0, scope='投稿写真') {
    if (!nextItems.length) return;
    session++; if (!isOpen()) previousFocus=document.activeElement;
    items=nextItems; index=Math.max(0,Math.min(selected,items.length-1)); viewer.dataset.scope=scope;
    viewer.classList.add('active'); viewer.classList.remove('photo-only'); viewer.setAttribute('aria-hidden','false');
    document.body.classList.add('media-viewer-open'); window.AndroidNative?.setPhotoViewerVisible?.(true); render(); viewer.querySelector('[data-media="close"]').focus({preventScroll:true});
  }
  function close() { session++; clearTimeout(tapTimer); reset(); viewer.classList.remove('active','photo-only'); viewer.setAttribute('aria-hidden','true'); document.body.classList.remove('media-viewer-open'); window.AndroidNative?.setPhotoViewerVisible?.(false); previousFocus?.focus?.({preventScroll:true}); }
  window.closePhotoLightbox=close;
  window.openPhotoLightbox=(src,alt,photos) => {
    const entries=(photos?.length ? photos : [src]).map(url=>({src:safePhoto(url)})).filter(v=>v.src);
    open(entries,Math.max(0,entries.findIndex(v=>v.src===src)),alt || '投稿写真');
  };
  async function openShopPhotos(shopId,src,photos) {
    const existing=flatten(shopGallery.filter(v=>String(v.shop_id)===String(shopId)));
    if(existing.some(item=>item.src===src)){open(existing,existing.findIndex(item=>item.src===src),'この店舗の写真');return;}
    window.openPhotoLightbox(src,'この店舗の写真',photos);
    if(typeof supabaseClient==='undefined'||!supabaseClient)return;
    const activeSession=session;
    const shop=shops.find(s=>String(s.id)===String(shopId)),jiro=shop?.sourceType==='jiro';
    try{
      let query=supabaseClient.from(jiro?'jiro_visits':'visits').select('id,user_id,shop_id,visited_at,order_text,comment,rating').eq('shop_id',shopId).eq('is_public',true);
      if(!jiro)query=query.lte('visited_on',getJstTodayStr());
      const {data:rows,error}=await query.order('visited_at',{ascending:false}).limit(30);if(error)throw error;
      const visible=(rows||[]).filter(v=>typeof blockedUserIds==='undefined'||!blockedUserIds.has(v.user_id));
      if(!visible.length)return;
      const [{data:photoRows,error:photoError},{data:profiles,error:profileError}]=await Promise.all([
        supabaseClient.from(jiro?'jiro_visit_photos':'visit_photos').select('visit_id,photo_url,created_at').in('visit_id',visible.map(v=>v.id)).order('created_at',{ascending:true}),
        supabaseClient.from('profiles').select('id,display_name,avatar_url').in('id',[...new Set(visible.map(v=>v.user_id))])
      ]);if(photoError||profileError)throw photoError||profileError;
      const nextRows=visible.map(v=>({...v,_ramenSource:jiro?'jiro':'iekei',shopName:shop?.name||'',displayName:profiles?.find(p=>p.id===v.user_id)?.display_name||'ユーザー',avatar_url:profiles?.find(p=>p.id===v.user_id)?.avatar_url||'',photo_urls:(photoRows||[]).filter(p=>p.visit_id===v.id).map(p=>p.photo_url),photo_urls_loaded:true}));
      window.setShopMediaGallery(nextRows);
      if(!isOpen()||session!==activeSession||scale>1)return;
      const current=items[index]?.src,next=flatten(nextRows);
      if(!next.some(item=>item.src===current))next.unshift(items[index]);
      open(next,Math.max(0,next.findIndex(item=>item.src===current)),`${shop?.name||'この店舗'}の写真`);
    }catch(error){console.warn('店舗の投稿写真を読み込めませんでした',error);}
  }
  function advance(delta) { if(scale>1) return; const next=index+delta; if(next>=0&&next<items.length){ index=next; render(); } }
  function scopeRows(v) {
    if(document.body.classList.contains('shop-public-page-open')) return shopGallery.filter(row=>String(row.shop_id)===String(v.shop_id));
    if(document.getElementById('public-profile-page')?.classList.contains('active')) return [...document.querySelectorAll('#user-profile-visits-list [data-media-visit]')].map(el=>cache()[el.dataset.mediaVisit]).filter(Boolean);
    const ids=[...document.querySelectorAll('#tab-feed [data-media-visit]')].map(el=>el.dataset.mediaVisit);
    return [...new Set(ids)].map(id=>mediaVisits.get(id)||cache()[id]).filter(Boolean);
  }
  async function openVisit(id,src) {
    const request=++session;
    const v=mediaVisits.get(String(id)) || cache()[id]; if(!v) return;
    let rows=scopeRows(v); if(!rows.some(row=>String(row.id)===String(v.id))) rows=[v];
    let next=flatten(rows), selected=next.findIndex(item=>String(item.visit.id)===String(id)&&(!src||item.src===src));
    if(selected<0){ next=flatten([v]); selected=Math.max(0,next.findIndex(item=>item.src===src)); }
    if(next.length) open(next,selected,document.body.classList.contains('shop-public-page-open') ? `${v.shopName || 'この店舗'}の写真` : '投稿写真');
    else if(v.photo_urls_loaded){originalCommunityDetail(id);return;}
    // Only fetch public photos for the already visible/authorized visit, never unrelated private records.
    if(!v.photo_urls_loaded && typeof supabaseClient !== 'undefined' && supabaseClient) {
      const activeSession=session;
      try {
        const table=v._ramenSource==='jiro' ? 'jiro_visit_photos' : 'visit_photos';
        const {data,error}=await supabaseClient.from(table).select('photo_url,created_at').eq('visit_id',id).order('created_at',{ascending:true});
        if(error) return;
        if(data?.length){ v.photo_urls=data.map(p=>p.photo_url); v.photo_urls_loaded=true; }
        if((isOpen()&&session===activeSession)||(!isOpen()&&session===request)) {
          const currentSrc=isOpen()?items[index]?.src:src;
          const updated=flatten(rows); if(updated.length) open(updated,Math.max(0,updated.findIndex(i=>i.src===currentSrc)) ,viewer.dataset.scope);
          else originalCommunityDetail(id);
        }
      } catch(error){ console.warn('写真の追加読み込みに失敗しました',error); if(!next.length&&session===request)originalCommunityDetail(id); }
    }
  }
  window.showCommunityVisitDetail=(id)=>openVisit(id);
  const originalOwnDetail=window.showPhotoDetail;
  window.showPhotoDetail=async (shopId,visitedAt)=>{
    const request=++session;
    const logs=typeof visits==='undefined'?[]:Object.entries(visits).flatMap(([id,value])=>(value.logs||[]).map(log=>({shopId:id,log}))).filter(v=>v.log.photos?.length).sort((a,b)=>String(b.log.visitedAt).localeCompare(String(a.log.visitedAt)));
    const next=[];
    for(const entry of logs){
      const shop=shops.find(s=>String(s.id)===String(entry.shopId));
      for(const photo of entry.log.photos){
        next.push({load:()=>loadPhotoFromFile(photo),visit:{...entry.log,shop_id:entry.shopId,shopName:shop?.name,displayName:typeof currentProfile==='undefined'?'自分の記録':currentProfile?.display_name || '自分の記録'},ownMenu:()=>{originalOwnDetail(entry.shopId,entry.log.visitedAt);document.getElementById('photo-modal')?.classList.remove('active');openOwnPhotoPostMenu();}});
      }
    }
    if(request!==session) return;
    open(next,Math.max(0,next.findIndex(i=>String(i.visit.shop_id)===String(shopId)&&i.visit.visitedAt===visitedAt)),'自分の記録');
  };
  viewer.addEventListener('click',event=>{
    const action=event.target.closest('[data-media]')?.dataset.media; if(!action) return;
    const item=items[index],v=item?.visit||{};
    if(action==='close') close();
    if(action==='prev') advance(-1); if(action==='next') advance(1);
    if(action==='more'){viewer.querySelector('.media-copy').classList.toggle('expanded');event.target.textContent=viewer.querySelector('.media-copy').classList.contains('expanded')?'折りたたむ':'続きを読む';}
    if(action==='menu'){if(item.ownMenu)item.ownMenu();else if(v.mediaMenu)v.mediaMenu();else if(v.id)openFeedPostMenu(v.id,v.user_id,event.target);}
    if(action==='profile'&&v.user_id){close();openUserProfile(v.user_id);}
    if(action==='shop'&&v.shop_id){close();showShopDetail(v.shop_id);}
  });
  const distance=()=>{const p=[...pointers.values()];return p.length<2?0:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);};
  stage.addEventListener('pointerdown',event=>{
    stage.setPointerCapture?.(event.pointerId); pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size===1){start={x:event.clientX,y:event.clientY,panX:x,panY:y,scale};moved=false;}
    if(pointers.size===2){pinch={distance:distance(),scale};moved=true;clearTimeout(tapTimer);}
  });
  stage.addEventListener('pointermove',event=>{
    if(!pointers.has(event.pointerId))return;
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size===2&&pinch){scale=Math.max(1,Math.min(4,pinch.scale*distance()/Math.max(1,pinch.distance)));transform();return;}
    if(start){const dx=event.clientX-start.x,dy=event.clientY-start.y;if(Math.hypot(dx,dy)>8)moved=true;if(scale>1){x=start.panX+dx;y=start.panY+dy;transform();}}
  });
  function endPointer(event){
    if(!pointers.has(event.pointerId))return;
    const wasPinch=!!pinch;pointers.delete(event.pointerId);
    if(pointers.size){const remaining=[...pointers.values()][0];start={x:remaining.x,y:remaining.y,panX:x,panY:y,scale};moved=true;return;}
    if(event.type==='pointerup'&&!wasPinch&&start){
      const dx=event.clientX-start.x,dy=event.clientY-start.y;
      if(start.scale===1&&scale===1&&dy>100&&dy>Math.abs(dx)*1.5)close();
      else if(start.scale===1&&scale===1&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3)advance(dx<0?1:-1);
      else if(!moved){const now=Date.now();if(now-lastTap<300){clearTimeout(tapTimer);scale=scale>1?1:2;x=y=0;transform();lastTap=0;}else{lastTap=now;tapTimer=setTimeout(()=>viewer.classList.toggle('photo-only'),300);}}
    }
    start=null;pinch=null;
  }
  stage.addEventListener('pointerup',endPointer);stage.addEventListener('pointercancel',endPointer);
  image.addEventListener('load',transform);window.addEventListener('resize',transform);
  // Capture before feed card click handlers: opening a photo must not open the old sheet as well.
  document.addEventListener('click',event=>{
    const action=event.target.closest('#feed-action-sheet-overlay button');
    if(action&&action.textContent.trim()!=='キャンセル'){close();return;}
    const target=event.target.closest('img.zoomable-photo, .psp-photo, .map-a-detail-photo img');
    if(!target||viewer.contains(target))return;
    event.preventDefault();event.stopImmediatePropagation();
    const img=target.matches('img')?target:target.querySelector('img');
    const src=img?.currentSrc||img?.src;
    const id=target.closest('[data-media-visit]')?.dataset.mediaVisit;
    if(id){openVisit(id,src);return;}
    if(target.closest('#community-modal')&&typeof communityModalCurrentVisitId!=='undefined'){openVisit(communityModalCurrentVisitId,src);return;}
    const candidates=[...target.closest('.photo-viewer-strip, #detail-photo-gallery, .feed-photo-wrap')?.querySelectorAll('img')||[]].map(i=>i.currentSrc||i.src);
    if(target.closest('#detail-photo-gallery')&&typeof currentShop!=='undefined'&&currentShop){openShopPhotos(currentShop.id,src,candidates);return;}
    window.openPhotoLightbox(src,img?.alt,candidates);
  },true);

  // Track activation order as well as z-index: nested sheets close one level at a time.
  const order=new WeakMap();let tick=0;
  const surfaceSelector='.modal.active, .app-announcement-overlay, .announcement-admin-overlay, .notification-overlay, #public-profile-page.active, #public-shop-page, #map-a-adjust-panel.is-open, #map-a-search-surface.is-open, #map-a-search-lineage-panel.is-open, #map-a-layer-panel, #location-search-modal, #custom-confirm-dialog, #feed-action-sheet-overlay';
  const candidates=()=>[...document.querySelectorAll(surfaceSelector)].filter(el=>{
    if(el.id==='public-shop-page'&&!document.body.classList.contains('shop-public-page-open'))return false;
    // An opening panel already owns Back, including its visibility transition.
    return !el.hidden&&getComputedStyle(el).display!=='none';
  });
  let previous=new Set();
  function track(){const next=new Set(candidates());for(const el of next)if(!previous.has(el))order.set(el,++tick);previous=next;}
  new MutationObserver(records=>{
    // Map marker updates and photo panning do not change the navigation stack.
    if(records.some(record=>record.type==='attributes'
      ? record.target===document.body||previous.has(record.target)||record.target.matches(surfaceSelector)
      : [...record.addedNodes,...record.removedNodes].some(node=>node.nodeType===1&&node.matches(surfaceSelector))))track();
  }).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','style','hidden'],childList:true});track();
  function closeTop(el){
    if(el.id==='custom-confirm-dialog'){const cancel=document.getElementById('custom-confirm-cancel');(getComputedStyle(cancel).display==='none'?document.getElementById('custom-confirm-ok'):cancel).click();return;}
    if(el.id==='feed-action-sheet-overlay'){el.remove();return;}
    if(el.id==='public-shop-page'){backFromPublicShopPage();return;}
    if(el.id==='public-profile-page'){closePublicProfilePage();return;}
    if(el.id==='record-modal'){closeRecordModal();return;}
    if(el.id==='community-modal'){closeCommunityModal();return;}
    if(el.id.startsWith('map-a-')&&window.closeMapDiscoveryTopSurface){window.closeMapDiscoveryTopSurface(el.id);return;}
    const close=el.querySelector('button[aria-label="閉じる"],button[aria-label="写真を閉じる"],.close-btn,.photo-post-close,button[onclick^="close"], [id$="-close"]');
    if(close){close.click();return;}
    // Existing backdrop handlers perform the same cleanup as their close buttons.
    el.click();
  }
  window.handleAppBack=()=>{
    const modeGuide=document.getElementById('ramen-mode-switch-guide');
    if(modeGuide?.open){modeGuide.close();return true;}
    const focused=document.activeElement;
    if(focused?.matches('input,textarea,[contenteditable="true"]')&&window.visualViewport&&innerHeight-visualViewport.height>120){focused.blur();return true;}
    const dialog=document.getElementById('custom-confirm-dialog');if(dialog&&getComputedStyle(dialog).display!=='none'){closeTop(dialog);return true;}
    const sheet=document.getElementById('feed-action-sheet-overlay');if(sheet){closeTop(sheet);return true;}
    if(isOpen()){close();return true;}
    track();const top=candidates().sort((a,b)=>(order.get(b)||0)-(order.get(a)||0))[0];
    if(top){closeTop(top);return true;}
    if(!document.getElementById('tab-map')?.classList.contains('active')){document.querySelector('.nav-item[data-tab="map"]')?.click();return true;}
    return false;
  };
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&window.handleAppBack()){event.preventDefault();event.stopImmediatePropagation();}
    if(isOpen()&&event.key==='ArrowRight')advance(1);if(isOpen()&&event.key==='ArrowLeft')advance(-1);
    if(isOpen()&&event.key==='Tab'){const controls=[...viewer.querySelectorAll('button:not([hidden]):not(:disabled)')].filter(el=>el.getClientRects().length);const first=controls[0],last=controls.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}}
  },true);
  // Only the left screen edge starts back navigation; map and gallery gestures elsewhere stay local.
  let edge=null;
  document.addEventListener('touchstart',event=>{const t=event.touches[0];edge=!window.AndroidNative&&event.touches.length===1&&t.clientX<=20&&!isOpen()?{x:t.clientX,y:t.clientY}:null;},{passive:true});
  document.addEventListener('touchmove',event=>{if(!edge)return;const t=event.touches[0];if(event.touches.length!==1||Math.abs(t.clientY-edge.y)>45){edge=null;return;}if(t.clientX-edge.x>15)event.preventDefault();},{passive:false});
  document.addEventListener('touchend',event=>{if(!edge)return;const t=event.changedTouches[0],begin=edge;edge=null;if(t.clientX-begin.x>85&&Math.abs(t.clientY-begin.y)<45)window.handleAppBack();},{passive:true});
  document.addEventListener('touchcancel',()=>{edge=null;},{passive:true});
})();
