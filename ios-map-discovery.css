/* Shared map layout for iOS, Android and desktop browsers. */
/* Unfolded Duo / wide landscape: keep the results alongside the map. */
html.ios-map-discovery.ios-map-wide .ios-map-searchbar { width:min(360px, 45vw); }
html.ios-map-discovery.ios-map-wide .map-a-card-region[data-ios-snap="full"] {
  left:max(14px, env(safe-area-inset-left, 0px)); right:auto;
  top:calc(env(safe-area-inset-top, 0px) + 110px);
  bottom:var(--ios-map-bottom-clearance); width:min(360px, 45vw); height:auto;
  border-radius:20px; overflow:hidden;
}
html.ios-map-discovery.ios-map-wide [data-ios-snap="full"] .ios-map-sheet-handle,
html.ios-map-discovery.ios-map-wide .ios-map-sheet-list-toggle { display:none; }
html.ios-map-discovery.ios-map-wide [data-ios-snap="full"] .map-a-card-head { margin:0 14px; height:48px; }
html.ios-map-discovery.ios-map-wide .ios-map-shop-list { height:calc(100% - 48px); }
html.ios-map-discovery.ios-map-wide #map-a-root:has([data-ios-snap="full"]) #map-a-location-trigger { visibility:visible; bottom:var(--ios-map-bottom-clearance); }
html.ios-map-active .app-container > .header { display:none!important; }
html.ios-map-discovery .header-buttons:empty { display:none; }
html.ios-map-discovery { --ios-map-bottom-clearance:calc(64px + max(12px, env(safe-area-inset-bottom, 0px)) + 26px); }
html.ios-native.ios-map-discovery:is(.ios-map-active, .ios-large-map):not(.ios-map-side-tabs) {
  --ios-map-nav-bottom: max(27px, env(safe-area-inset-bottom, 0px));
  --ios-map-bottom-clearance: calc(64px + var(--ios-map-nav-bottom) + 8px);
}
html.ios-native.ios-map-discovery.ios-map-active:not(.ios-map-side-tabs) #map-a-root:has(.map-a-card-region:is([data-ios-snap="card"], [data-ios-snap="peek"])) {
  /* The card rail already includes 12px below the card. */
  --ios-map-bottom-clearance: calc(64px + var(--ios-map-nav-bottom) + 9px - 12px);
}
html.ios-map-discovery #map-a-root { --map-a-card-width:min(340px, calc(100vw - 40px)); --ios-map-sheet-height:134px; --ios-map-accent:#d9443c; }
html.ios-map-discovery .map-a-adjust-panel { padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px); }
html.ios-map-discovery .map-a-adjust-footer { bottom:env(safe-area-inset-bottom,0px); min-height:68px; padding:10px 12px; }
html.ios-map-discovery.ios-map-adjust-open .bottom-nav { visibility:hidden!important; pointer-events:none!important; }
html.ios-map-discovery .ios-map-top-controls { position:absolute; z-index:9; top:calc(env(safe-area-inset-top, 0px) + 10px); left:14px; right:14px; pointer-events:auto; }
html.ios-map-discovery .ios-map-searchbar { height:48px; padding:2px 6px; display:flex; align-items:center; gap:6px; border-radius:26px; background:#fff; box-shadow:0 3px 18px #14271b22; color:#292d2a; }
html.ios-map-discovery .ios-map-mode-toggle { position:relative; width:44px; height:44px; flex:0 0 44px; padding:0; border:0; border-radius:14px; overflow:hidden; background:transparent; }
html.ios-map-discovery .ios-map-mode-toggle img { display:block; width:100%; height:100%; object-fit:cover; pointer-events:none; }

#ramen-mode-switch-guide {
  position: fixed;
  inset: 0;
  margin: auto;
  height: fit-content;
  box-sizing: border-box;
  width: min(360px, calc(100% - 40px));
  max-height: calc(100% - 40px);
  padding: 24px;
  border: 1px solid var(--ui-rule, #e5ded5);
  border-radius: 24px;
  background: var(--ui-paper, #fff);
  color: var(--ui-ink, #222);
  box-shadow: 0 12px 44px #0003;
  text-align: center;
}
#ramen-mode-switch-guide::backdrop { background: #0005; }
#ramen-mode-switch-guide img { width: 56px; height: 56px; border-radius: 14px; }
#ramen-mode-switch-guide h2 { margin: 10px 0 8px; font-size: 19px; font-weight: 800; }
#ramen-mode-switch-guide p {
  margin: 0 0 18px;
  color: var(--ui-muted, #5e625f);
  font-size: 14px;
  line-height: 1.65;
}
#ramen-mode-switch-guide button {
  width: 100%;
  min-height: 44px;
  touch-action: manipulation;
  border: 0;
  border-radius: 12px;
  background: var(--ui-surface, #f3eee9);
  color: var(--ui-ink, #222);
  font: inherit;
  font-weight: 750;
}
html.ios-map-discovery #map-a-search-trigger { height:44px; min-width:0; flex:1; overflow:hidden; padding:0 2px; border:0; border-radius:0; box-shadow:none; background:transparent; backdrop-filter:none; gap:4px; }
html.ios-map-discovery #map-a-search-trigger > svg { display:none; }
html.ios-map-discovery #map-a-search-trigger .map-a-search-copy { font-size:14px; font-weight:500; color:#515950; white-space:nowrap; text-overflow:ellipsis; }
html.ios-map-discovery #map-a-search-trigger .map-a-search-copy::after { content:none; }
html.ios-map-discovery .ios-map-profile { display:grid; place-items:center; width:42px; height:42px; flex:0 0 42px; padding:10px; border:0; border-radius:50%; background:#fdf0eb; color:#b33e34; }
html.ios-map-discovery .ios-map-profile svg { width:22px; height:22px; }
html.ios-map-discovery .ios-map-chips { display:flex; align-items:center; gap:7px; margin-top:4px; }
html.ios-map-discovery .ios-map-chips > button, html.ios-map-discovery .ios-map-lineage-rail > .ios-map-new-toggle { display:flex; align-items:center; justify-content:center; height:34px; min-height:34px; width:auto; min-width:0; flex:0 0 auto; padding:0 14px; gap:6px; border:1px solid #e9e9e4; border-radius:18px; background:#fff; color:#3c463e; box-shadow:0 2px 9px #102b1714; font-size:12px; font-weight:650; }
html.ios-map-discovery .ios-map-chips > button.is-active, html.ios-map-discovery .ios-map-lineage-rail > .ios-map-new-toggle.is-active { background:#fcece5; border-color:#edc4b9; color:#a9362b; }
html.ios-map-discovery #map-a-open-toggle.is-active {
  background: #16815f;
  border-color: #35b889;
  color: white;
}
html.ios-map-discovery #map-a-open-toggle.is-active #map-a-open-label { color: white; }
html.ios-map-discovery .ios-map-tools #map-a-adjust-trigger { width:42px; margin-left:auto; padding:10px; }
html.ios-map-discovery .ios-map-tools #map-a-adjust-trigger svg { width:20px; height:20px; }
html.ios-map-discovery .ios-map-tools #map-a-filter-label { display:none; }
html.ios-map-discovery .map-a-color-legend { display:none!important; }
html.ios-map-discovery .map-a-center-target {
  display:none; top:50%; left:50%;
  border-radius:50%; background:#ffffffeb;
  box-shadow:0 1px 5px #17212d40;
}
html.ios-map-discovery.ios-map-gesture-active .map-a-center-target { display:block; }
/* The distance caption must not change the title or metadata row heights. */
html.ios-map-discovery .map-a-card-region:not([data-ios-snap="peek"]) .map-a-card {
  grid-template-rows:20px 18px 1fr;
  row-gap:3px;
}
html.ios-map-discovery .map-a-card-region:not([data-ios-snap="peek"]) .map-a-card-title-row { padding-right:74px; }
html.ios-map-discovery .map-a-card-region:not([data-ios-snap="peek"]) .map-a-card-distance { position:absolute; top:11px; right:10px; line-height:12px; }
html.ios-map-discovery .map-a-card-meta { align-self:center; }
html.ios-map-discovery .map-a-card-region:not([data-ios-snap="peek"]) .map-a-card-hours { top:54px; bottom:auto; }

/* Center the name in the space between the 4px lineage stripe and metadata. */
html.ios-map-discovery .map-a-card-name,
html.ios-map-discovery .ios-map-peek-detail:not(:has(.ios-map-peek-hours.is-wrapped)) .ios-map-peek-title-row strong {
  transform:translateY(-2.75px);
}


html.ios-map-discovery .map-a-layer-control { top:calc(env(safe-area-inset-top, 0px) + 132px); right:14px; }
html.ios-map-discovery .map-a-layer-trigger { width:44px; height:44px; padding:12px; border:0; border-radius:50%; background:#fff; box-shadow:0 2px 12px #102b1724; }
html.ios-map-discovery .map-a-layer-panel { top:52px; }
html.ios-map-discovery #map-a-location-trigger { position:absolute; z-index:7; right:14px; bottom:calc(var(--ios-map-bottom-clearance) + var(--ios-map-sheet-height) + 15px); width:44px; height:44px; min-height:44px; border:0; border-radius:50%; background:#fff; color:#2869c6; box-shadow:0 2px 12px #102b1724; transition:bottom .25s ease; pointer-events:auto; }
html.ios-map-discovery #map-a-location-trigger.is-active { background:#2869c6; color:#fff; }
html.ios-map-discovery #map-a-root:has([data-ios-snap="full"]) #map-a-location-trigger { visibility:hidden; }
/* Existing shop cards float directly on the map; only the expanded list has a panel. */
html.ios-map-discovery .map-a-card-region { position:absolute; left:0; right:0; bottom:var(--ios-map-bottom-clearance); height:var(--ios-map-sheet-height); padding:0; border-radius:0; background:transparent; box-shadow:none; pointer-events:auto; overflow:hidden; transition:height .25s ease; }
html.ios-map-discovery .map-a-card-region.is-ios-dragging { transition:none; }
html.ios-map-discovery .ios-map-sheet-handle { display:grid; place-items:center; width:100%; height:26px; padding:0; border:0; background:none; touch-action:none; cursor:ns-resize; }
html.ios-map-discovery .ios-map-sheet-handle > span { width:34px; height:4px; border-radius:4px; background:#fff; box-shadow:0 1px 5px #26392d40; }
html.ios-map-discovery .map-a-card-head { height:30px; gap:6px; padding:0 14px 3px; font-size:12px; text-shadow:none; }
html.ios-map-discovery .map-a-card-head strong, html.ios-map-discovery .map-a-card-head > span { min-height:24px; padding:4px 9px; border:0; border-radius:14px; box-shadow:0 1px 7px #26392d1c; background:#fff; backdrop-filter:none; }
html.ios-map-discovery #map-a-rail-heading { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11px; font-weight:650; }
html.ios-map-discovery #map-a-rail-position { margin-left:auto; font-size:11px; color:#59635b; flex-shrink:0; }
html.ios-map-discovery .ios-map-sheet-list-toggle { display:flex; align-items:center; justify-content:center; flex:0 0 48px; min-height:30px; padding:4px 6px; border:0; border-radius:15px; background:#fff; color:#3c4b3f; font-size:11px; font-weight:600; white-space:nowrap; }
html.ios-map-discovery .map-a-card-rail { padding:4px 14px 12px; touch-action:pan-x; }
html.ios-map-discovery [data-ios-snap="peek"] .map-a-card-rail { visibility:hidden; }
html.ios-map-discovery .map-a-card-region[data-ios-snap="full"] { left:10px; right:10px; border-radius:25px; background:#fff; box-shadow:0 4px 24px #193b2529; }
html.ios-map-discovery [data-ios-snap="full"] .ios-map-sheet-handle > span { background:#dce1d9; box-shadow:none; }
html.ios-map-discovery [data-ios-snap="full"] .map-a-card-head strong, html.ios-map-discovery [data-ios-snap="full"] .map-a-card-head > span { box-shadow:none; }
html.ios-map-discovery .ios-map-shop-list { height:calc(100% - 204px); overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; border-top:1px solid #edf0e8; }
html.ios-map-discovery .map-a-card-region:not([data-ios-snap="full"]) .ios-map-shop-list { display:none; }
html.ios-map-discovery .ios-map-list-heading { padding:10px 16px; font-size:12px; font-weight:650; color:#687468; background:#fafbf7; }
html.ios-map-discovery .ios-map-shop-row { position:relative; display:flex; align-items:center; gap:12px; width:100%; min-height:88px; padding:13px 16px; border:0; border-bottom:1px solid #e9ede5; background:#fff; color:#2c332c; text-align:left; }
html.ios-map-discovery .ios-map-shop-row::before { content:""; position:absolute; top:16px; bottom:16px; left:0; width:3px; border-radius:0 3px 3px 0; background:var(--ios-map-shop-color); }
html.ios-map-discovery .ios-map-shop-row.is-selected { background:color-mix(in srgb,var(--ios-map-shop-color) 7%,#fff); }
html.ios-map-discovery .ios-map-shop-copy { min-width:0; flex:1; }
html.ios-map-discovery .ios-map-shop-title { display:flex; align-items:baseline; gap:8px; }
html.ios-map-discovery .ios-map-shop-title strong { min-width:0; flex:1; }
html.ios-map-discovery .ios-map-shop-row strong { display:block; font-size:14px; font-weight:650; overflow-wrap:anywhere; }
html.ios-map-discovery .ios-map-shop-row small { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:5px; font-size:11px; color:#697468; }
html.ios-map-discovery .ios-map-shop-category { display:inline-flex; align-items:center; gap:5px; }
html.ios-map-discovery .ios-map-shop-category::before { content:""; width:6px; height:6px; border-radius:50%; background:var(--ios-map-shop-color); }
html.ios-map-discovery .ios-map-shop-status.is-open { color:var(--shop-status-open); }
html.ios-map-discovery .ios-map-shop-status.is-scheduled { color:var(--ui-ink,#211e1b); }
html.ios-map-discovery .ios-map-shop-status.is-soon { color:var(--shop-status-soon); }
html.ios-map-discovery .ios-map-shop-status.is-closed { color:var(--shop-status-closed); }
html.ios-map-discovery .ios-map-shop-row .ios-map-shop-hours { margin-top:3px; }
html.ios-map-discovery .ios-map-shop-hours[hidden] { display:none; }
html.ios-map-discovery .ios-map-shop-distance { display:inline-flex; flex-direction:column; align-items:flex-end; flex:0 0 auto; min-width:40px; text-align:right; font-size:11px; white-space:nowrap; color:#697468; }
html.ios-map-discovery .ios-map-shop-distance .map-a-distance-origin { margin:0; font-size:8px; }
html.ios-map-discovery .ios-map-shop-photo { flex:0 0 64px; width:64px; height:64px; object-fit:cover; border-radius:12px; background:#f4f4ef; }
html.ios-map-discovery .ios-map-list-note { padding:14px 17px; font-size:12px; line-height:1.7; color:#697468; }
html.ios-map-discovery .ios-map-show-results { position:sticky; top:0; z-index:2; display:flex; align-items:center; gap:9px; width:100%; padding:14px 16px; margin-bottom:14px; border:0; border-radius:13px; background:#2e6049; color:#fff; box-shadow:0 2px 7px #234f3026; font-size:14px; font-weight:650; }
html.ios-map-discovery .ios-map-show-results svg { width:21px; height:21px; }
html.ios-map-discovery .ios-map-show-results span:last-child { margin-left:auto; font-size:12px; }
html.ios-map-discovery .ios-map-account-tools { display:flex; align-items:center; justify-content:flex-end; gap:7px; padding-bottom:15px; }
html.ios-map-discovery .ios-map-account-tools .header-btn { display:flex; align-items:center; gap:5px; padding:10px 12px; min-height:44px; border:1px solid #e3e7dd; border-radius:14px; background:#fff; color:#4b544b; font-size:12px; font-weight:650; }
html.ios-map-discovery .ios-map-account-tools svg { width:18px; height:18px; }
html.ios-map-discovery.ios-map-active .leaflet-control-zoom { display:none; }
html.ios-map-discovery.ios-map-active #map .leaflet-bottom.leaflet-right { left:12px; right:70px; bottom:calc(var(--ios-map-bottom-clearance) + var(--ios-map-sheet-height) + 8px); }
html.ios-map-discovery #map .leaflet-control-attribution { float:left; margin:0; max-width:100%; padding:2px 5px; border-radius:5px; background:rgba(255,255,255,.93); color:#47504a; font-size:9px; }
html.ios-native #map .leaflet-control-attribution { display:none; }

html.mobile-web-map.ios-map-discovery.ios-map-active:not(.ios-large-map) {
  --mobile-web-tab-bottom: var(--ios-map-nav-bottom, max(12px, env(safe-area-inset-bottom, 0px)));
  --ios-map-bottom-clearance: calc(64px + var(--mobile-web-tab-bottom) + 4px);
}
html.mobile-web-map.ios-map-discovery.ios-map-active:not(.ios-large-map) #map-a-root:has(.map-a-card-region:is([data-ios-snap="card"], [data-ios-snap="peek"])) {
  /* The card rail already reserves 12px below its cards. */
  --ios-map-bottom-clearance: calc(64px + var(--mobile-web-tab-bottom) - 3px);
}
html.mobile-web-map.ios-map-discovery.ios-map-active:not(.ios-large-map) #map .leaflet-bottom.leaflet-right {
  left: max(12px, env(safe-area-inset-left, 0px));
  right: max(12px, env(safe-area-inset-right, 0px));
  bottom: max(1px, calc(var(--mobile-web-tab-bottom) - 12px));
}
html.mobile-web-map.ios-map-discovery.ios-map-active:not(.ios-large-map) #map .leaflet-control-attribution {
  padding: 0 4px;
  line-height: 10px;
}
/* Four navigation destinations plus a separate nearby action, matching the reference. */
html.ios-map-discovery .bottom-nav { left:12px!important; right:12px!important; bottom:var(--ios-map-nav-bottom, max(12px, env(safe-area-inset-bottom, 0px)))!important; height:64px!important; padding:0!important; gap:10px; align-items:stretch; border:0!important; background:transparent!important; box-shadow:none!important; backdrop-filter:none!important; -webkit-backdrop-filter:none!important; }
html.ios-map-discovery .ios-map-nav-tabs { min-width:0; flex:1; display:flex; align-items:stretch; padding:5px; border-radius:32px; background:rgba(255,255,255,.78); border:1px solid rgba(255,255,255,.8); box-shadow:0 3px 18px #192e2326,inset 0 1px 0 #fff; backdrop-filter:blur(18px) saturate(1.45); -webkit-backdrop-filter:blur(18px) saturate(1.45); }
html.ios-map-discovery .bottom-nav .nav-item { min-width:0; min-height:52px; padding:5px 0!important; margin:0!important; gap:3px; justify-content:center; border-radius:26px; color:#35473c!important; transform:none!important; animation:none!important; }
html.ios-map-discovery .bottom-nav .nav-item > svg { width:22px!important; height:22px!important; }
html.ios-map-discovery .bottom-nav .nav-item > span { color:inherit!important; font-size:10px!important; font-weight:600!important; white-space:nowrap; }
html.ios-map-discovery .bottom-nav .nav-item.active { color:#9b2922!important; background:rgba(225,74,57,.16)!important; }
html.ios-map-discovery .bottom-nav .nav-item.active::after { content:none!important; }
html.ios-map-discovery .bottom-nav .nearby-btn { flex:0 0 64px; width:64px; height:64px; border:1px solid rgba(255,255,255,.8); border-radius:50%; background:rgba(255,255,255,.8); color:#92291f!important; box-shadow:0 3px 18px #192e2326,inset 0 1px 0 #fff; backdrop-filter:blur(18px) saturate(1.45); -webkit-backdrop-filter:blur(18px) saturate(1.45); }
html.ios-map-discovery .bottom-nav .nearby-btn .nav-circle { width:28px!important; height:26px!important; margin:0!important; padding:0!important; border-radius:0!important; background:transparent!important; box-shadow:none!important; border:0!important; }
html.ios-map-discovery .bottom-nav .nearby-btn .nav-circle svg { width:25px!important; height:25px!important; color:inherit!important; stroke:currentColor!important; }
html.ios-map-discovery.ios-map-active .content { padding-bottom:0!important; }
html.ios-map-discovery.ios-map-active .map-view { height:100%!important; padding-bottom:0!important; }
html.ios-native-glass.ios-map-active .ios-map-nav-tabs, html.ios-native-glass.ios-map-active .bottom-nav .nearby-btn { background:transparent!important; border-color:transparent; box-shadow:none; backdrop-filter:none; -webkit-backdrop-filter:none; }
html.ios-native-tabs .ios-map-nav-tabs { opacity:0; pointer-events:none; }
@media (prefers-reduced-transparency:reduce) {
  html.ios-map-discovery .ios-map-nav-tabs, html.ios-map-discovery .bottom-nav .nearby-btn { background:#fff; backdrop-filter:none; -webkit-backdrop-filter:none; }
}
@media (max-width:360px) {
  html.ios-map-discovery .ios-map-top-controls { left:10px; right:10px; }
  html.ios-map-discovery #map-a-search-trigger .map-a-search-copy { font-size:12px; }
  html.ios-map-discovery .ios-map-chips { gap:5px; }
  html.ios-map-discovery .ios-map-chips > button { padding:0 12px; font-size:11px; }
  html.ios-map-discovery .ios-map-account-tools .header-btn { padding:10px 8px; font-size:11px; }
}
/* Wide screens keep the same top search and bottom card/navigation layout. */
@media (min-width:600px) {
  html.ios-map-discovery #map-a-root { --map-a-card-width:calc(100vw - max(14px, env(safe-area-inset-left, 0px)) - max(14px, env(safe-area-inset-right, 0px)) - 12px); }
}
@media (orientation:landscape) {
  html.ios-map-discovery .map-a-card-rail {
    padding-left:max(14px, env(safe-area-inset-left, 0px));
    padding-right:max(14px, env(safe-area-inset-right, 0px));
  }
  html.ios-map-discovery .ios-map-sheet-handle { left:max(14px, env(safe-area-inset-left, 0px)); }
  html.ios-map-discovery .app-container > .header {
    padding-left:max(16px, env(safe-area-inset-left, 0px));
    padding-right:max(16px, env(safe-area-inset-right, 0px));
  }
  html.ios-map-discovery .ios-map-top-controls {
    left:max(14px, env(safe-area-inset-left, 0px));
    right:max(14px, env(safe-area-inset-right, 0px));
  }
  html.ios-map-discovery .bottom-nav {
    left:max(12px, env(safe-area-inset-left, 0px))!important;
    right:max(12px, env(safe-area-inset-right, 0px))!important;
  }
  html.ios-map-discovery body:not(:has(#tab-lineage.active)) .bottom-nav { display:flex!important; }
  html.ios-map-discovery:not(.ios-map-active) body:not(:has(#tab-lineage.active)) .app-container > .header { display:flex!important; }
}

@media (prefers-reduced-motion:reduce) {
  html.ios-map-discovery .map-a-card-region, html.ios-map-discovery #map-a-location-trigger { transition:none; }
}

/* Cards stay on the map without a separate summary band. Counts live inside the list. */
html.ios-map-discovery .map-a-card-head { display:none; }
html.ios-map-discovery .map-a-card-rail { padding-top:4px; }
html.ios-map-discovery .map-a-card { height:var(--map-a-card-height); padding-top:11px; }
html.ios-map-discovery .ios-map-sheet-handle { position:absolute; z-index:3; top:0; left:14px; width:var(--map-a-card-width); height:16px; border-radius:18px 18px 0 0; background:transparent; }
html.ios-map-discovery .ios-map-sheet-handle > span { width:38px; height:4px; align-self:start; margin-top:5px; background:#fffdfa; box-shadow:0 0 0 1px #25211f40,0 1px 3px #25211f33; }
html.ios-map-discovery .ios-map-sheet-handle:focus-visible { outline:2px solid #9b2922; outline-offset:-3px; }
html.ios-map-discovery [data-ios-snap="full"] .ios-map-sheet-handle { top:0; left:0; width:100%; height:24px; }
html.ios-map-discovery [data-ios-snap="full"] .ios-map-sheet-handle > span { margin-top:8px; background:#929b94; box-shadow:none; }
html.ios-map-discovery [data-ios-snap="full"] .map-a-card-head { height:40px; margin:28px 14px 0; padding:0; display:flex; align-items:center; gap:8px; background:none; box-shadow:none; }
html.ios-map-discovery [data-ios-snap="full"] #map-a-rail-heading { flex:1; min-width:0; padding:0; margin:0; background:none; box-shadow:none; border:0; border-radius:0; font-size:13px; font-weight:650; color:#2d3b31; }
html.ios-map-discovery #map-a-rail-position { display:none; }
html.ios-map-discovery [data-ios-snap="full"] #map-a-rail-position { display:block; flex:0 0 auto; min-height:0; padding:0; background:none; box-shadow:none; font-size:11px; color:#687468; }
html.ios-map-discovery .ios-map-sheet-list-toggle { min-height:40px; padding:0 6px; background:none; color:#435649; font-size:12px; }
html.ios-map-discovery [data-ios-snap="full"] .map-a-card-rail { display:none; }
html.ios-map-discovery .ios-map-shop-list { height:calc(100% - 68px); }
html.ios-map-discovery .ios-map-peek-card { display:none; }
html.ios-map-discovery [data-ios-snap="peek"] .ios-map-sheet-handle { top:0; left:14px; width:var(--map-a-card-width); height:10px; }
html.ios-map-discovery [data-ios-snap="peek"] .map-a-card-rail { visibility:visible; }
html.ios-map-discovery [data-ios-snap="peek"] .map-a-card { display:block; height:56px; padding:0; }
html.ios-map-discovery [data-ios-snap="peek"] .map-a-card > :not(.ios-map-peek-card) { display:none; }
html.ios-map-discovery [data-ios-snap="peek"] .map-a-empty-card { position:relative; height:56px; padding:0; border-radius:18px; }
html.ios-map-discovery [data-ios-snap="peek"] .ios-map-peek-card { display:flex; position:relative; align-items:center; width:100%; height:56px; padding:6px 5px 0 11px; color:var(--map-a-ink); overflow:hidden; }
html.ios-map-discovery .ios-map-peek-detail { display:grid; flex:1; min-width:0; grid-template-rows:18px auto; row-gap:4px; align-content:center; min-height:44px; margin:0; padding:0; border:0; background:transparent; color:inherit; text-align:left; cursor:pointer; }
html.ios-map-discovery .ios-map-peek-detail:disabled { opacity:1; cursor:default; }
html.ios-map-discovery .ios-map-peek-title-row { display:flex; align-items:center; gap:8px; min-width:0; }
html.ios-map-discovery .ios-map-peek-title-row strong { min-width:0; flex:1; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; font-size:13px; }
html.ios-map-discovery .ios-map-peek-meta { min-width:0; display:flex; flex-wrap:wrap; align-items:center; gap:1px 5px; font-size:10px; line-height:12px; font-weight:500; color:#637065; white-space:nowrap; }
html.ios-map-discovery .ios-map-peek-meta .map-a-chip { margin:0; }
html.ios-map-discovery .ios-map-peek-category { flex:0 0 auto; max-width:none; overflow:visible; white-space:nowrap; }
html.ios-map-discovery .ios-map-peek-status { flex:0 0 auto; }
html.ios-map-discovery .ios-map-peek-distance { flex:0 0 auto; font-size:10px; }
html.ios-map-discovery .ios-map-peek-hours { flex:1 1 0; min-width:0; white-space:nowrap; }
html.ios-map-discovery .ios-map-peek-hours.is-wrapped { flex-basis:100%; }
html.ios-map-discovery .ios-map-peek-actions { display:flex; flex:0 0 auto; margin-left:3px; }
html.ios-map-discovery .ios-map-peek-action { position:relative; display:grid; place-items:center; flex:0 0 44px; width:44px; height:44px; border:0; border-radius:10px; background:none; color:#4d4742; text-decoration:none; }
html.ios-map-discovery .ios-map-peek-action::before { content:""; position:absolute; width:32px; height:32px; border:1px solid rgba(41,35,31,.1); border-radius:10px; background:#f6f3ef; }
html.ios-map-discovery .ios-map-peek-action[hidden], html.ios-map-discovery .ios-map-peek-category[hidden], html.ios-map-discovery .ios-map-peek-status[hidden] { display:none; }
html.ios-map-discovery .ios-map-peek-action svg { position:relative; width:15px; height:15px; pointer-events:none; }
html.ios-map-discovery .ios-map-peek-action.is-x svg { width:15px; height:15px; }
html.ios-map-discovery .ios-map-peek-action.is-detail { margin:0; min-width:44px; padding:0; font-size:10px; font-weight:750; color:#fff; }
html.ios-map-discovery .ios-map-peek-action.is-detail::before { display:block; width:32px; height:32px; background:var(--map-a-brand); border-color:var(--map-a-brand); }
html.ios-map-discovery .ios-map-peek-action.is-detail > span { position:relative; pointer-events:none; }
html.ios-map-discovery .ios-map-peek-detail:focus-visible, html.ios-map-discovery .ios-map-peek-action:focus-visible { outline:2px solid #9b2922; outline-offset:-3px; }
html.ios-map-discovery .ios-map-peek-action:active::before { background:#eae5df; }
html.ios-map-discovery .bottom-nav .nearby-btn.is-now-active { background:rgba(255,236,228,.8)!important; color:#ae2e24!important; }
html.ios-native-glass.ios-map-active .bottom-nav .nearby-btn.is-now-active { background:rgba(225,74,57,.1)!important; }
html.ios-map-discovery .bottom-nav .nearby-btn.is-now-active::after { content:""!important; display:block; position:absolute; right:9px; top:9px; width:7px; height:7px; border-radius:50%; background:#b4352a; }
html.ios-map-discovery .bottom-nav .nearby-btn.is-loading .nav-circle svg { display:none; }
html.ios-map-discovery .bottom-nav .nearby-btn.is-loading .nav-circle::before { content:""; display:block; width:20px; height:20px; border:2px solid #e3c0b7; border-top-color:#ad3429; border-radius:50%; animation:ios-map-now-spin .8s linear infinite; }
html.ios-map-discovery .bottom-nav .nearby-btn.is-loading > span { font-size:9px!important; }
@keyframes ios-map-now-spin { to { transform:rotate(360deg); } }
/* Keep text opaque while making the map easier to see during a pan or pinch. */
html.ios-map-discovery .ios-map-searchbar, html.ios-map-discovery .ios-map-profile, html.ios-map-discovery .ios-map-nav-tabs, html.ios-map-discovery .bottom-nav .nearby-btn { transition:background-color .18s ease,box-shadow .18s ease; }
html.ios-map-interacting .ios-map-searchbar { background:rgba(255,255,255,.18); box-shadow:0 2px 12px #14271b0a; backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px); }
html.ios-map-interacting .ios-map-profile { background:rgba(253,240,235,.15); }
html.ios-map-interacting .map-a-card-region, html.ios-map-interacting .map-a-layer-control, html.ios-map-interacting #map-a-location-trigger { visibility:hidden; pointer-events:none; }
/* The compact rail explicitly restores visibility, so hide it directly too. */
html.ios-map-discovery.ios-map-interacting .map-a-card-rail { visibility:hidden; pointer-events:none; }
html.ios-map-interacting .ios-map-chips, html.ios-map-interacting .ios-map-tools { display:none; }
html.ios-map-interacting .map-a-layer-control { top:calc(env(safe-area-inset-top, 0px) + 80px); }
html.ios-map-interacting .ios-map-nav-tabs, html.ios-map-interacting .bottom-nav .nearby-btn { background-color:rgba(255,255,255,.22); }
html.ios-map-interacting .bottom-nav .nearby-btn.is-now-active { background:rgba(255,236,228,.2)!important; }
html.ios-native-glass.ios-map-interacting .bottom-nav .nearby-btn.is-now-active { background:rgba(225,74,57,.05)!important; }
@media (prefers-reduced-motion:reduce) {
  html.ios-map-discovery .bottom-nav .nearby-btn.is-loading .nav-circle::before { animation:none; }
  html.ios-map-discovery .ios-map-searchbar, html.ios-map-discovery .ios-map-profile, html.ios-map-discovery .ios-map-nav-tabs, html.ios-map-discovery .bottom-nav .nearby-btn { transition:none; }
}
@media (prefers-reduced-transparency:reduce) {
  html.ios-map-discovery .ios-map-nav-tabs, html.ios-map-discovery .bottom-nav .nearby-btn, html.ios-map-discovery .bottom-nav .nearby-btn.is-now-active { background:#fff!important; backdrop-filter:none; -webkit-backdrop-filter:none; }
  html.ios-map-interacting .ios-map-searchbar { background:#fff; backdrop-filter:none; -webkit-backdrop-filter:none; }
}

@media (max-height:620px) {
  html.ios-map-discovery .map-a-card { padding-top:9px; }
}

/* Fixed quick filters, a freely scrolling lineage rail, then a separate tools row. */
html.ios-map-discovery .ios-map-search-actions { display:flex; flex:0 0 auto; gap:2px; }
html.ios-map-discovery .ios-map-search-actions .header-btn { display:grid; place-items:center; flex:0 0 40px; width:40px; height:44px; min-height:44px; padding:10px; border:0; border-radius:22px; background:transparent; box-shadow:none; }
html.ios-map-discovery .ios-map-search-actions .header-btn svg { width:20px; height:20px; stroke:#a83a30; }
html.ios-map-discovery .ios-map-chips { min-width:0; gap:6px; min-height:44px; }
html.ios-map-discovery .ios-map-chip-strip { position:relative; flex:1; min-width:0; }
html.ios-map-discovery .ios-map-lineage-rail { min-width:0; flex:1; display:flex; gap:6px; padding:5px 2px; overflow-x:auto; overscroll-behavior-x:contain; touch-action:pan-x; scrollbar-width:none; }
html.ios-map-discovery .ios-map-lineage-rail::-webkit-scrollbar { display:none; }
html.ios-map-discovery .ios-map-chip-strip.has-more .ios-map-lineage-rail {
  mask-image: linear-gradient(to right, black calc(100% - 28px), transparent);
}
html.ios-map-discovery :is(.ios-map-chip-next, .desktop-map-chip-prev) { display:none; }
html.ios-map-discovery .ios-map-chip-strip.has-more > .ios-map-chip-next {
  position: absolute;
  top: 50%;
  right: 0;
  display: grid;
  place-items: center;
  width: 26px;
  height: 30px;
  padding: 0;
  transform: translateY(-50%);
  border: 1px solid var(--ui-rule, #e5ded5);
  border-radius: 15px;
  background: var(--ui-paper, white);
  color: var(--ui-ink, #211e1b);
  font-size: 21px;
  line-height: 1;
}
html.ios-map-discovery .ios-map-lineage-chip { flex:0 0 auto; display:inline-flex; align-items:center; justify-content:center; gap:6px; height:34px; padding:0 13px; border:1px solid #e9e9e4; border-radius:18px; background:#fff; color:#3c463e; box-shadow:0 2px 7px #102b1714; font-size:12px; font-weight:650; white-space:nowrap; }
/* Extend touch targets vertically without adding visual bulk to the pills. */
html.ios-map-discovery .ios-map-chips button { position:relative; }
html.ios-map-discovery .ios-map-chips button::after { content:""; position:absolute; inset:-5px 0; }
html.ios-map-discovery .ios-map-lineage-dot { flex:0 0 8px; width:8px; height:8px; border-radius:50%; background:var(--lineage-color); box-shadow:0 0 0 1px #00000012; }
html.ios-map-discovery .ios-map-lineage-chip.is-active { border-color:var(--lineage-color); background:color-mix(in srgb,var(--lineage-color) 14%,white); box-shadow:inset 0 0 0 1px var(--lineage-color); color:#232a25; }
html.ios-map-discovery .ios-map-tools { display:flex; justify-content:flex-end; margin-top:5px; height:44px; pointer-events:none; }
html.ios-map-discovery .ios-map-tools #map-a-adjust-trigger { display:grid; place-items:center; height:44px; width:44px; margin:0; border:0; border-radius:50%; padding:12px; background:#fff; box-shadow:0 2px 12px #102b1724; pointer-events:auto; }
html.ios-map-discovery .map-a-layer-control { top:calc(env(safe-area-inset-top,0px) + 166px); }
html.ios-map-interacting .ios-map-top-controls { pointer-events:none; }
html.ios-map-interacting .ios-map-searchbar { pointer-events:auto; }
html.ios-map-discovery .header-buttons .header-btn { display:grid; place-items:center; flex:0 0 36px; width:36px; height:36px; min-width:36px; padding:7px; }
html.ios-map-discovery .header-buttons .header-btn svg { display:block; width:20px; height:20px; }

html.ios-map-discovery .ios-map-top-controls { pointer-events:none; }
html.ios-map-discovery .ios-map-searchbar, html.ios-map-discovery .ios-map-chips { pointer-events:auto; }
html.ios-map-discovery .header h1 { min-width:0; flex:1; font-size:17px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
html.ios-map-discovery .header-buttons { flex:0 0 auto; gap:5px; margin-left:8px; }

/* Override the original dock button's flex basis as well as its width. */
html.ios-map-discovery .ios-map-tools #map-a-adjust-trigger { flex:0 0 44px; width:44px; min-width:44px; max-width:44px; height:44px; min-height:44px; max-height:44px; aspect-ratio:1; box-sizing:border-box; border-radius:50%; }
html.ios-map-discovery.ios-map-interacting .ios-map-tools { display:none; pointer-events:none; }

/* Showing every lineage is an explicit action, separate from clearing a selection. */
html.ios-map-discovery .ios-map-lineage-all { flex:0 0 auto; height:34px; padding:0 13px; border:1px solid #e9e9e4; border-radius:18px; background:#fff; color:#3c463e; box-shadow:0 2px 7px #102b1714; font-size:12px; font-weight:650; white-space:nowrap; }
html.ios-map-discovery .ios-map-lineage-all.is-active { border-color:#526457; background:#e8eee8; box-shadow:inset 0 0 0 1px #526457; }

@media (max-height:570px) and (orientation:landscape) {
  /* Keep the map tools clear of the bottom card on a short screen. */
  html.ios-map-discovery .ios-map-chips { padding-right:156px; }
  html.ios-map-discovery .ios-map-tools {
    position:absolute; top:52px; right:0; width:44px; margin-top:0;
  }
  html.ios-map-discovery .map-a-layer-control {
    top:calc(env(safe-area-inset-top, 0px) + 62px);
    right:calc(max(14px, env(safe-area-inset-right, 0px)) + 52px);
  }
  html.ios-map-discovery #map-a-location-trigger {
    top:calc(env(safe-area-inset-top, 0px) + 62px); bottom:auto;
    right:calc(max(14px, env(safe-area-inset-right, 0px)) + 104px);
  }
}

/* Announcements share the search/filter safe area instead of the map's top edge. */
html.ios-map-discovery .ios-map-top-controls > #map-announcement-banner {
  position:relative; top:auto; left:auto; right:auto; z-index:auto;
  max-width:none; margin:8px 0 0; pointer-events:auto;
}
html.ios-map-discovery #map-announcement-banner.is-expanded {
  max-height:160px; overflow:auto; overscroll-behavior:contain;
}
html.ios-map-discovery .map-a-layer-control {
  top:calc(env(safe-area-inset-top,0px) + 166px + var(--ios-map-announcement-height,0px));
}
html.ios-map-interacting #map-announcement-banner { visibility:hidden; pointer-events:none; }
@media (max-height:570px) and (orientation:landscape) {
  html.ios-map-discovery .map-a-layer-control { top:calc(env(safe-area-inset-top,0px) + 62px); }
}
/* Shared Now surface on every destination, including native-map screens. */
html.ios-map-discovery .bottom-nav #btn-nearby-center {
  background:rgba(255,255,255,.85) !important; border:1px solid #ffffff80 !important;
  box-shadow:0 3px 18px #192e2326; backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px);
}
@media (prefers-color-scheme:dark) {
 html.ios-map-discovery .bottom-nav #btn-nearby-center { background:rgba(52,49,47,.92) !important; border-color:#ffffff26 !important; color:#ffab97 !important; }
 html.ios-map-discovery .bottom-nav #btn-nearby-center.is-now-active { background:#b34d37 !important;color:#fff !important; }
 html.ios-map-discovery #map-a-search-trigger .map-a-search-copy,
 html.ios-map-discovery .ios-map-lineage-rail > .ios-map-new-toggle { color:#f4eee8 !important; }
 html.ios-map-discovery .ios-map-search-actions .header-btn svg { stroke:#ffab97 !important; }
 html.ios-map-discovery #map-announcement-banner button { color:#f4dab0; }
 #tab-feed .feed-toolbar, #tab-feed .feed-ranking-widget,
 #tab-feed .feed-ranking-summary, #tab-feed .feed-ranking-body,
 #tab-feed .feed-ranking-more { background:#2b2826 !important;color:#f4eee8 !important;border-color:#514841 !important; }
 #tab-feed .feed-ranking-summary *, #tab-feed .feed-ranking-more * { color:inherit !important; }
 #tab-feed .feed-scope-tab { color:#beb3aa !important; }
 #tab-feed .feed-scope-tab[aria-selected="true"] { color:#ffab97 !important; }
 #tab-mypage .mypage-count-label, #tab-lineage #lineage-toolbar-fixed > div:first-child,
 #tab-lineage #lineage-toolbar-fixed a { color:#beb3aa !important; }
}
@media (prefers-color-scheme:dark) {
 html #tab-feed > div.feed-toolbar:first-child,
 html #tab-feed .feed-ranking-more-button { background:#2b2826 !important;color:#ffab97 !important;border-color:#514841 !important; }
}

/* Preserve the layers glyph when selected; the mobile button stays white. */
html.ios-map-discovery #map-a-layer-trigger.is-active { color:#403a36; }
@media (prefers-color-scheme:dark) {
 html.ios-map-discovery #map-a-layer-trigger.is-active { color:#f4eee8; }
}

/* Header trial: 38px mode artwork, 44px touch target, 48px common bar. */
html.ios-map-discovery .ios-map-mode-toggle {
  width:44px; height:44px; flex-basis:44px; display:grid; place-items:center;
  border-radius:14px;
}
html.ios-map-discovery .ios-map-mode-toggle img,
html.ios-map-discovery .header.tab-chrome .tab-chrome-mode img {
  display:block; width:38px; height:38px; border-radius:11px; object-fit:cover;
}
html.ios-map-discovery .ios-map-searchbar { box-sizing:border-box; height:48px; }
html.ios-map-discovery .header.tab-chrome {
  box-sizing:border-box; height:calc(env(safe-area-inset-top,0px) + 59px);
  min-height:calc(env(safe-area-inset-top,0px) + 59px);
  padding:calc(env(safe-area-inset-top,0px) + 10px) 20px 0;
}
html.ios-map-discovery .header.tab-chrome .tab-chrome-mode { width:44px; height:48px; padding:0; }
html.ios-map-discovery .header.tab-chrome .header-buttons,
html.ios-map-discovery .ios-map-search-actions { gap:2px; }
html.ios-map-discovery .header.tab-chrome .header-btn,
html.ios-map-discovery .ios-map-search-actions .header-btn {
  width:40px; min-width:0; box-sizing:border-box; flex:0 0 40px; height:44px; padding:10px;
}
html.ios-map-discovery .header.tab-chrome .header-btn svg,
html.ios-map-discovery .ios-map-search-actions .header-btn svg { width:20px; height:20px; }
@media (max-width:360px) {
 html.ios-map-discovery .header.tab-chrome { padding-left:16px; padding-right:16px; }
 html.ios-map-discovery .header.tab-chrome .header-buttons,
 html.ios-map-discovery .ios-map-search-actions { gap:0; }
 html.ios-map-discovery .header.tab-chrome .header-btn,
 html.ios-map-discovery .ios-map-search-actions .header-btn { width:34px; flex-basis:34px; }
 html.ios-map-discovery .header.tab-chrome .tab-chrome-title { font-size:15px; }
}

/* Search uses the same safe-area offset and 48px row as the map bar. */
html.ios-map-discovery .map-a-search-top {
  padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 0;
}
html.ios-map-discovery .map-a-search-row { min-height:48px; height:48px; }
html.ios-map-discovery .map-a-search-field-wrap { height:48px; }
html.ios-map-discovery .map-a-search-back,
html.ios-map-discovery .map-a-search-submit { height:44px; }
html.ios-map-discovery .map-a-search-surface,
html.ios-map-discovery .map-a-search-surface.is-open { transform:none; }
@media (max-width:360px) {
 html.ios-map-discovery .map-a-search-top { padding-left:10px; padding-right:10px; }
}
@media (prefers-color-scheme:dark) {
 html.ios-map-discovery .map-a-card-region[data-ios-snap="full"] {
   background:var(--tab-paper,#2b2826);
   box-shadow:0 4px 24px #0005;
 }
 html.ios-map-discovery [data-ios-snap="full"] .ios-map-sheet-handle > span { background:var(--tab-muted,#beb3aa); }
 html.ios-map-discovery [data-ios-snap="full"] :is(#map-a-rail-heading,.ios-map-sheet-list-toggle,.ios-map-shop-row) {
   color:var(--tab-ink,#f4eee8);
 }
 html.ios-map-discovery [data-ios-snap="full"] :is(#map-a-rail-position,.ios-map-list-heading,.ios-map-list-note,.ios-map-shop-row small,.ios-map-shop-distance) {
   color:var(--tab-muted,#beb3aa);
 }
 html.ios-map-discovery [data-ios-snap="full"] :is(.ios-map-shop-list,.ios-map-shop-row,.ios-map-list-heading) {
   background:var(--tab-paper,#2b2826);
   border-color:var(--tab-rule,#514841);
 }
 html.ios-map-discovery [data-ios-snap="full"] .ios-map-shop-row.is-selected { background:#383330; }
 html.ios-map-discovery [data-ios-snap="full"] .ios-map-shop-status.is-open { color:#79dfb8; }
 html.ios-map-discovery [data-ios-snap="full"] .ios-map-shop-status.is-soon { color:#ffcb83; }
 html.ios-map-discovery [data-ios-snap="full"] .ios-map-shop-status.is-closed { color:var(--tab-muted,#beb3aa); }
 html.ios-map-discovery [data-ios-snap="full"] .ios-map-shop-photo { background:#383330; }
 html.ios-map-discovery .map-a-search-surface { background:var(--tab-canvas);color:var(--tab-ink); }
 html.ios-map-discovery .map-a-search-top,
 html.ios-map-discovery .map-a-search-field-wrap,
 html.ios-map-discovery .map-a-search-back { background:var(--tab-paper);color:var(--tab-ink);border-color:var(--tab-rule); }
 html.ios-map-discovery .map-a-search-input { color:var(--tab-ink); }
 html.ios-map-discovery .map-a-search-input::placeholder { color:var(--tab-muted); }
 html.ios-map-discovery .map-a-search-tab { color:var(--tab-muted); }
 html.ios-map-discovery .map-a-search-tab.is-active { color:var(--tab-accent); }
 /* This stylesheet is injected after index.html by the native wrapper. Keep
    the dark tab rules here so the light fixed colors above cannot win later. */
 html.ios-map-discovery .bottom-nav .nav-item { color:#ded5ce!important; }
 html.ios-map-discovery .bottom-nav .nav-item.active { color:#ffab97!important;background:#583a30!important; }
 html.ios-map-discovery .bottom-nav .nearby-btn { color:#ffab97!important; }
 html.ios-map-discovery .bottom-nav .nearby-btn.is-now-active { color:#fff!important;background:#a84935!important; }
}

/* The Duo outer display shares its right edge with the camera and status bar. */
html.ios-map-discovery.ios-duo-closed {
  --bottom-nav-height: 0px !important; /* The vertical dock does not cover the bottom edge. */
  --duo-rail-width: 48px;
  --duo-rail-right: calc(max(44px, calc(var(--duo-system-right, 56px) / 2 + 6px)) - var(--duo-rail-width) / 2);
  --duo-content-right: calc(var(--duo-rail-right) + var(--duo-rail-width) + 3px);
  --duo-header-right: max(var(--duo-content-right), calc(var(--duo-system-right, 56px) + 4px));
  --duo-header-top: max(env(safe-area-inset-top, 0px), calc(var(--duo-camera-center-y, 48px) - 24px));
  /* Leave room for the expanded status strip even before UIKit reports it. */
  --duo-rail-top: max(176px, calc(var(--duo-system-bottom, 104px) + 10px));
  --duo-nav-gap: 8px;
  --duo-control-step: calc(var(--duo-rail-width) + var(--duo-nav-gap));
  --ios-map-bottom-clearance: max(0px, calc(env(safe-area-inset-bottom, 0px) - 6px));
  /* Match the card's visible bottom, including the rail's 12px bottom padding. */
  --duo-bottom: calc(var(--ios-map-bottom-clearance) + 12px);
  /* Four tab targets and Now, with 3px of glass padding above and below the tabs. */
  --duo-nav-height: calc(5 * var(--duo-rail-width) + 6px + var(--duo-nav-gap));
  --duo-nav-top: max(
    calc(100dvh - var(--duo-nav-height) - var(--duo-bottom)),
    0px
  );
}
html.ios-map-discovery.ios-duo-closed .ios-map-top-controls {
  top: var(--duo-header-top);
  left: 14px;
  right: var(--duo-header-right);
}
html.ios-map-discovery.ios-duo-closed .ios-map-tools {
  position: absolute;
  top: calc(var(--duo-rail-top) - var(--duo-header-top));
  right: calc(var(--duo-rail-right) - var(--duo-header-right));
  width: var(--duo-rail-width);
  margin: 0;
}
html.ios-map-discovery.ios-duo-closed .ios-map-chips { padding-right: 0; }
html.ios-map-discovery.ios-duo-closed .map-a-layer-control {
  top: calc(var(--duo-rail-top) + var(--duo-control-step));
  right: var(--duo-rail-right);
}
html.ios-map-discovery.ios-duo-closed .map-a-layer-panel {
  top: 0;
  right: 52px;
  width: min(248px, calc(100vw - var(--duo-content-right) - 16px));
}
html.ios-map-discovery.ios-map-side-tabs #map-a-root #map-a-location-trigger {
  top: calc(var(--duo-nav-top) - var(--duo-rail-width) - 18px);
  right: var(--duo-rail-right);
  bottom: auto;
}
html.ios-map-discovery.ios-duo-closed .ios-map-tools #map-a-adjust-trigger {
  flex-basis: var(--duo-rail-width);
}
html.ios-map-discovery.ios-duo-closed #map-a-root:has([data-ios-snap="full"]) #map-a-location-trigger {
  visibility: visible;
}
html.ios-map-discovery.ios-duo-closed .ios-map-tools #map-a-adjust-trigger,
html.ios-map-discovery.ios-duo-closed .map-a-layer-trigger,
html.ios-map-discovery.ios-duo-closed #map-a-root #map-a-location-trigger {
  box-sizing: border-box;
  width: var(--duo-rail-width);
  min-width: var(--duo-rail-width);
  max-width: var(--duo-rail-width);
  height: var(--duo-rail-width);
  min-height: var(--duo-rail-width);
  max-height: var(--duo-rail-width);
}
html.ios-map-discovery.ios-duo-closed.ios-map-interacting #map-a-root:has([data-ios-snap="full"]) #map-a-location-trigger {
  visibility: hidden;
}
html.ios-map-discovery.ios-map-side-tabs .bottom-nav {
  left: auto !important;
  right: var(--duo-rail-right) !important;
  top: var(--duo-nav-top);
  bottom: auto !important;
  height: var(--duo-nav-height) !important;
  width: var(--duo-rail-width);
  flex-direction: column;
  align-items: stretch;
  gap: var(--duo-nav-gap);
}
html.ios-map-discovery.ios-map-side-tabs .ios-map-nav-tabs {
  box-sizing: border-box;
  min-height: 0;
  flex-direction: column;
  padding: 2px;
}
html.ios-map-discovery.ios-map-side-tabs .ios-map-nav-tabs .nav-item {
  flex: 1 1 0;
  min-height: 0;
  padding: 0 !important;
}
html.ios-map-discovery.ios-map-side-tabs .ios-map-nav-tabs .nav-item > span { display: none; }
html.ios-map-discovery.ios-map-side-tabs .bottom-nav #btn-nearby-center {
  box-sizing: border-box;
  flex: 0 0 var(--duo-rail-width);
  width: var(--duo-rail-width);
  height: var(--duo-rail-width);
  min-height: var(--duo-rail-width);
  border-radius: 50%;
}
html.ios-map-discovery.ios-duo-closed .map-a-card-region {
  right: var(--duo-content-right);
}
html.ios-map-discovery.ios-duo-closed #map-a-root {
  --map-a-card-width: calc((100vw - var(--duo-content-right)) * 0.8);
}
html.ios-map-discovery.ios-duo-closed :is(.map-a-search-top, .app-container > .header, .psp-header) {
  padding-right: var(--duo-header-right);
}
html.ios-map-discovery.ios-duo-closed .map-a-search-top {
  padding-top: var(--duo-header-top);
}
/* Secondary screens reserve the system column for the whole scroll area,
   so controls also clear the clock after scrolling. Backdrops remain full-screen. */
html.ios-map-discovery.ios-duo-closed .map-a-adjust-panel {
  --duo-adjust-top: max(env(safe-area-inset-top, 0px), calc(var(--duo-camera-center-y, 48px) - 32px));
  padding-top: var(--duo-adjust-top);
}
html.ios-map-discovery.ios-duo-closed .map-a-adjust-head {
  column-gap: 8px;
  padding-top: 10px;
  padding-bottom: 5px;
  padding-right: var(--duo-header-right);
}
html.ios-map-discovery.ios-duo-closed .map-a-adjust-tabs {
  margin-right: var(--duo-header-right);
  /* Let the full-width scroll area begin below the system indicators. */
  margin-bottom: max(0px, calc(var(--duo-system-bottom, 150px) - var(--duo-adjust-top) - 110px));
}
html.ios-map-discovery.ios-duo-closed #map-a-adjust-updated-at { display: none; }
html.ios-map-discovery.ios-duo-closed .map-a-adjust-footer {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  row-gap: 4px;
}
html.ios-map-discovery.ios-duo-closed .map-a-adjust-footer-date {
  display: block;
  grid-column: 2;
  text-align: right;
}
html.ios-map-discovery.ios-duo-closed .map-a-search-results {
  margin-right: var(--duo-header-right);
}
html.ios-map-discovery.ios-duo-closed .map-a-search-lineage-panel {
  right: var(--duo-header-right);
}
html.ios-map-discovery.ios-duo-closed #public-shop-page {
  background: var(--ui-surface, #f7f3f0);
}
html.ios-map-discovery.ios-duo-closed .psp-header-inner {
  box-sizing: border-box;
  min-height: calc(var(--duo-header-top) + 48px);
  padding: var(--duo-header-top) 6px 0 23px;
  gap: 8px;
}
html.ios-map-discovery.ios-duo-closed .psp-brand {
  min-width: 0;
}
html.ios-map-discovery.ios-duo-closed .psp-brand span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
html.ios-map-discovery.ios-duo-closed .psp-logo {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: 11px;
}
html.ios-map-discovery.ios-duo-closed .psp-map-back {
  flex-shrink: 0;
  min-height: 44px;
}
html.ios-map-discovery.ios-duo-closed .psp-shell {
  box-sizing: border-box;
  max-width: calc(100% - var(--duo-content-right));
  margin-right: var(--duo-content-right);
  padding-right: 12px;
}
html.ios-map-discovery.ios-duo-closed .feed-ranking-detail-page {
  box-sizing: border-box;
  padding-right: var(--duo-header-right);
}
html.ios-map-discovery.ios-duo-closed body:has(
  .modal.active:not(#shop-detail-modal),
  .app-announcement-overlay, .announcement-admin-overlay, .notification-overlay,
  .feed-ranking-detail-page:not([hidden]), #feed-action-sheet-overlay,
  #map-a-search-surface.is-open, #map-a-adjust-panel.is-open
) .bottom-nav {
  visibility: hidden !important;
}
html.ios-map-discovery.ios-duo-closed :is(
  .modal:not(#shop-detail-modal, #ramen-photo-viewer),
  .notification-overlay, .announcement-admin-overlay, .app-announcement-overlay,
  #location-search-modal, #feed-action-sheet-overlay, #custom-confirm-dialog
) {
  box-sizing: border-box;
  padding-right: var(--duo-header-right) !important;
}
/* The image still fills the viewer; only the controls avoid the camera. */
html.ios-map-discovery.ios-duo-closed #ramen-photo-viewer .media-top {
  padding-right: var(--duo-header-right);
}
html.ios-map-discovery.ios-duo-closed #ramen-photo-viewer .media-next {
  right: var(--duo-header-right);
}
html.ios-map-discovery.ios-duo-closed .app-container > .header.tab-chrome {
  height: calc(var(--duo-header-top) + 49px);
  min-height: calc(var(--duo-header-top) + 49px);
  padding: var(--duo-header-top) calc(var(--duo-header-right) + 6px) 0 20px;
}
html.ios-map-discovery.ios-duo-closed .header.tab-chrome .tab-chrome-title {
  position: static;
  flex: 1;
  min-width: 0;
  transform: none;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
}
html.ios-map-discovery.ios-duo-closed .header.tab-chrome .tab-chrome-mode { flex-shrink: 0; }
html.ios-map-discovery.ios-duo-closed :is(#tab-feed, #tab-lineage, #tab-mypage, #public-profile-page) {
  box-sizing: border-box;
  padding-right: var(--duo-content-right);
}
html.ios-map-discovery.ios-duo-closed #tab-feed .feed-toolbar {
  flex-wrap: wrap;
  row-gap: 4px;
}
html.ios-map-discovery.ios-duo-closed #feed-record-fab {
  right: calc(var(--duo-content-right) + 16px) !important;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px)) !important;
}
html.ios-map-discovery.ios-duo-closed #lineage-search-wrap { min-width: 0; }
html.ios-native.ios-duo-closed .lineage-rotate-hint { display: none; }
html.ios-map-discovery.ios-duo-closed.ios-map-active .map-a-card-region[data-ios-snap="full"] {
  right: var(--duo-content-right);
  bottom: var(--duo-bottom);
}

.ios-duo-map-view { display: none; }
html.ios-map-discovery.ios-large-map .ios-duo-map-view {
  display: inline-flex;
  gap: 3px;
  padding: 3px;
  border: 1px solid var(--ui-rule, #e5ded5);
  border-radius: 22px;
  background: var(--ui-paper, #fff);
  pointer-events: auto;
}
html.ios-map-discovery.ios-large-map .ios-duo-map-view > button,
html.ios-map-discovery.ios-large-map .ios-duo-shop-detail {
  min-height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: 18px;
  color: var(--ui-ink, #292522);
  background: transparent;
  font: inherit;
  font-size: 12px;
  font-weight: 750;
}
html.ios-map-discovery.ios-large-map .ios-duo-map-view > button[aria-pressed="true"],
html.ios-map-discovery.ios-large-map .ios-duo-shop-detail {
  background: var(--ui-surface, #f3eee9);
  color: var(--tab-accent, #ad382a);
}
html.ios-map-discovery.ios-large-map {
  --duo-rail-width: 48px;
  --duo-nav-gap: 8px;
  --duo-rail-right: max(16px, calc(var(--duo-system-right, 0px) / 2 + 6px - var(--duo-rail-width) / 2));
  --duo-content-right: calc(var(--duo-rail-right) + var(--duo-rail-width) + 12px);
  --duo-open-header-right: max(var(--duo-content-right), env(safe-area-inset-right, 0px));
  --duo-open-header-top: max(18px, calc(env(safe-area-inset-top, 0px) + 10px));
  --duo-bottom: max(16px, env(safe-area-inset-bottom, 0px));
  --duo-nav-height: calc(5 * var(--duo-rail-width) + 6px + var(--duo-nav-gap));
  --duo-nav-top: calc(100dvh - var(--duo-bottom) - var(--duo-nav-height));
}
html.ios-map-discovery.ios-large-map-landscape {
  --bottom-nav-height: 0px !important;
  --ios-map-bottom-clearance: var(--duo-bottom);
}
html.ios-map-discovery.ios-large-map .ios-map-top-controls {
  top: var(--duo-open-header-top);
}
html.ios-map-discovery.ios-large-map .app-container > .header.tab-chrome {
  height: calc(var(--duo-open-header-top) + 49px);
  min-height: calc(var(--duo-open-header-top) + 49px);
  padding: var(--duo-open-header-top) var(--duo-open-header-right) 0 20px;
}
html.ios-map-discovery.ios-large-map .map-a-search-top {
  padding: var(--duo-open-header-top) var(--duo-open-header-right) 0 14px;
}
html.ios-map-discovery.ios-large-map .psp-header-inner {
  box-sizing: border-box;
  min-height: calc(var(--duo-open-header-top) + 49px);
  padding: var(--duo-open-header-top) var(--duo-open-header-right) 0 20px;
}
html.ios-map-discovery.ios-large-map #public-profile-page .public-profile-page-heading {
  padding-top: var(--duo-open-header-top);
}
html.ios-map-discovery.ios-large-map .feed-ranking-detail-page {
  box-sizing: border-box;
  padding-right: var(--duo-open-header-right);
}
html.ios-map-discovery.ios-large-map #ramen-photo-viewer .media-top {
  padding-top: var(--duo-open-header-top);
  padding-right: var(--duo-open-header-right);
}
html.ios-map-discovery.ios-large-map #ramen-photo-viewer .media-next {
  right: var(--duo-open-header-right);
}
html.ios-map-discovery.ios-large-map #map-a-root {
  --map-a-card-width: min(340px, calc(100vw - var(--duo-content-right) - 28px));
}
html.ios-map-discovery.ios-large-map-landscape .map-a-card-region {
  right: var(--duo-content-right);
}
html.ios-map-discovery.ios-large-map :is(#tab-feed, #tab-lineage, #tab-mypage, #public-profile-page, .psp-shell) {
  box-sizing: border-box;
  padding-right: var(--duo-content-right);
}
html.ios-native.ios-large-map .lineage-lane {
  gap: 12px;
  padding: 0 6px;
}
html.ios-native.ios-large-map :is(.lineage-node, .lineage-node-group, .lineage-node-group .g-layer) {
  width: 100px;
  min-width: 100px;
  height: 52px;
}
html.ios-map-discovery.ios-large-map #feed-record-fab {
  right: var(--duo-content-right) !important;
}
html.ios-map-discovery.ios-large-map .ios-map-tools {
  position: fixed;
  top: calc(max(112px, env(safe-area-inset-top, 0px) + 104px));
  right: var(--duo-rail-right);
  width: var(--duo-rail-width);
  height: var(--duo-rail-width);
  margin: 0;
}
html.ios-map-discovery.ios-large-map .map-a-layer-control {
  top: calc(max(112px, env(safe-area-inset-top, 0px) + 104px) + 56px);
  right: var(--duo-rail-right);
}
html.ios-map-discovery.ios-large-map .map-a-layer-panel {
  top: 0;
  right: 56px;
}
html.ios-map-discovery.ios-large-map :is(.ios-map-tools #map-a-adjust-trigger, .map-a-layer-trigger, #map-a-root #map-a-location-trigger) {
  box-sizing: border-box;
  flex-basis: var(--duo-rail-width);
  width: var(--duo-rail-width);
  min-width: var(--duo-rail-width);
  max-width: var(--duo-rail-width);
  height: var(--duo-rail-width);
  min-height: var(--duo-rail-width);
  max-height: var(--duo-rail-width);
}
html.ios-map-discovery.ios-large-map .map-a-adjust-panel {
  right: var(--duo-open-header-right);
  padding-top: var(--duo-open-header-top);
}
html.ios-map-discovery.ios-large-map .ios-map-sheet-list-toggle,
html.ios-map-discovery.ios-duo-map-list .ios-map-sheet-handle { display: none; }
html.ios-map-discovery.ios-large-map:not(.ios-duo-map-list) .ios-duo-map-view {
  margin-top: 6px;
}

html.ios-map-discovery.ios-duo-map-list {
  --duo-map-column: min(44vw, 352px);
  --duo-map-left: max(14px, env(safe-area-inset-left, 0px));
  --duo-map-split: calc(var(--duo-map-left) + var(--duo-map-column) + 12px);
}
html.ios-map-discovery.ios-duo-map-list.ios-map-active #map {
  margin-left: var(--duo-map-split);
  width: calc(100% - var(--duo-map-split));
}
html.ios-map-discovery.ios-duo-map-list .ios-map-top-controls {
  left: var(--duo-map-left);
  right: auto;
  width: var(--duo-map-column);
}
html.ios-map-discovery.ios-duo-map-list.ios-map-interacting :is(.ios-map-chips, .ios-map-tools) {
  display: flex;
}
html.ios-map-discovery.ios-duo-map-list.ios-map-interacting .ios-map-searchbar {
  background: var(--ui-paper, #fff);
}
html.ios-map-discovery.ios-duo-map-list .map-a-card-region[data-ios-snap="full"] {
  /* 48px search, 4px gap, 44px filters, 44px view switch and 8px spacing. */
  top: calc(var(--duo-open-header-top) + var(--ios-map-announcement-height, 0px) + 148px);
  bottom: var(--ios-map-bottom-clearance);
  left: var(--duo-map-left);
  right: auto;
  width: var(--duo-map-column);
  height: auto;
  display: flex;
  flex-direction: column;
  border-radius: 20px 20px 0 0;
}
html.ios-map-discovery.ios-duo-map-list.ios-map-interacting .map-a-card-region {
  visibility: visible;
}
html.ios-map-discovery.ios-duo-map-list [data-ios-snap="full"] .map-a-card-head {
  flex: 0 0 40px;
  margin: 0;
  padding: 0 12px;
}
html.ios-map-discovery.ios-duo-map-list .map-a-card-rail {
  display: none;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-list {
  height: auto;
  min-height: 0;
  flex: 1;
}
/* Composite the opaque panel separately from the moving Android map. */
html.android-native.ios-map-discovery.ios-duo-map-list .map-a-card-region[data-ios-snap="full"] {
  background: var(--ui-paper, #fff);
  transform: translateZ(0);
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-detail {
  display: block;
  margin: 4px 12px 8px auto;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-detail[hidden] { display: none; }
html.ios-map-discovery.ios-duo-map-list:not(.ios-map-interacting) #map-a-root #map-a-location-trigger {
  visibility: visible;
}

/* Open Duo: search and filter chips share a row above the dockable shop list. */
html.ios-map-discovery.ios-large-map {
  --duo-map-column: min(35vw, 352px);
  --duo-map-left: max(14px, env(safe-area-inset-left, 0px));
  --duo-map-panel-top: calc(var(--duo-open-header-top) + var(--ios-map-announcement-height, 0px) + 60px);
  --duo-map-panel-bottom: 0px;
}
html.ios-map-discovery.ios-large-map-landscape {
  --duo-map-column: clamp(320px, 40vw, 384px);
}
html.ios-map-discovery.ios-large-map-landscape #map .leaflet-bottom.leaflet-right {
  right: var(--duo-content-right);
  bottom: var(--duo-bottom);
}
html.ios-map-discovery:is(.ios-native.ios-large-map, .android-native.ios-large-map-landscape) #shop-detail-modal .visit-stats {
  grid-template-columns: minmax(72px, 23fr) minmax(0, 54fr) minmax(72px, 23fr);
}
html.ios-map-discovery:is(.ios-native.ios-large-map, .android-native.ios-large-map-landscape) #shop-detail-modal .stat-label {
  white-space: nowrap;
}
html.ios-map-discovery.ios-large-map .ios-map-top-controls {
  left: var(--duo-map-left);
  right: var(--duo-content-right);
  width: auto;
  display: grid;
  grid-template-columns: var(--duo-map-column) minmax(0, 1fr);
  align-items: center;
  gap: 8px 12px;
}
html.ios-map-discovery.ios-large-map .ios-map-searchbar {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
}
/* Keep the Android WebView from reusing shifted tiles for the panel and its header. */
html.android-native.ios-map-side-tabs .ios-map-searchbar,
html.android-native.ios-map-side-tabs #shop-detail-modal :is(.modal-content, .modal-header) {
  transform: translateZ(0);
}
html.android-native.ios-duo-map-list #shop-detail-modal .modal-badges {
  flex-wrap: wrap;
}
html.android-native.ios-duo-map-list #shop-detail-modal #detail-origin {
  max-width: 100%;
  white-space: normal;
  overflow-wrap: anywhere;
}
html.ios-map-discovery.ios-duo-map-list.ios-map-active #shop-detail-modal {
  align-items: flex-start;
  padding: var(--duo-map-panel-top) 0 var(--duo-map-panel-bottom) var(--duo-map-left);
  box-sizing: border-box;
  background: transparent;
  pointer-events: none;
}
html.ios-map-discovery.ios-duo-map-list:is(.ios-map-side-tabs, .desktop-map-discovery).ios-map-active body.shop-detail-open .bottom-nav {
  z-index: 2000;
}
html.ios-map-discovery.ios-duo-map-list:is(.ios-map-side-tabs, .desktop-map-discovery).ios-map-active #shop-detail-modal {
  z-index: 1999;
}
html.ios-map-discovery.ios-duo-map-list.ios-map-active #shop-detail-modal .modal-content {
  width: var(--duo-map-column);
  height: 100%;
  max-height: 100%;
  margin: 0;
  border-radius: 20px 20px 0 0 !important;
  animation: none;
  pointer-events: auto;
}
html.ios-map-discovery.ios-duo-map-list.ios-map-active #shop-detail-modal .modal-handle {
  display: none;
}
html.ios-duo-map-list.ios-map-active #shop-detail-modal #nav-section .nav-buttons {
  display: flex;
  flex-wrap: wrap;
}
html.ios-duo-map-list.ios-map-active #shop-detail-modal #nav-section .btn-nav {
  flex: 1 1 0;
  min-width: max-content;
  padding-inline: 8px;
  gap: 4px;
  font-size: 13px;
  white-space: nowrap;
}
html.ios-map-discovery.ios-duo-map-list.ios-map-active body.shop-detail-open .map-a-root {
  visibility: visible;
}
html.ios-map-discovery.ios-duo-map-list.ios-map-active body.shop-detail-open .map-a-card-region {
  display: none;
}
html.ios-map-discovery.ios-large-map .ios-map-chips {
  min-width: 0;
  margin: 0;
}
html.ios-map-discovery.ios-large-map #map-announcement-banner {
  grid-column: 1 / -1;
}
html.ios-map-discovery.ios-duo-map-list.ios-map-active #map {
  margin-left: 0;
  width: 100%;
}
html.ios-map-discovery.ios-large-map .ios-duo-map-view {
  position: absolute;
  z-index: 8;
  top: calc(max(112px, env(safe-area-inset-top, 0px) + 104px) + 112px);
  right: var(--duo-rail-right);
  width: var(--duo-rail-width);
  height: var(--duo-rail-width);
  box-sizing: border-box;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 50%;
}
html.ios-map-discovery.ios-large-map .ios-duo-map-view > button {
  width: 100%;
  height: 100%;
  padding: 0;
  border-radius: 50%;
  font-size: 11px;
  background: var(--ui-paper, #fff);
  box-shadow: 0 2px 12px #102b1724;
}
html.ios-map-discovery.ios-large-map:not(.ios-duo-map-list) .ios-duo-map-view {
  margin: 0;
}
html.ios-map-discovery.ios-duo-map-list .map-a-card-region[data-ios-snap="full"] {
  --duo-list-expanded: calc(100% - var(--duo-map-panel-top) - var(--duo-map-panel-bottom));
  --duo-list-handle-height: 52px;
  --duo-list-height: var(--duo-list-expanded);
  top: auto;
  bottom: var(--duo-map-panel-bottom);
  height: clamp(var(--duo-list-handle-height), var(--duo-list-drag-height, var(--duo-list-height)), var(--duo-list-expanded));
  box-sizing: border-box;
}
.ios-duo-list-stow { display: none; }
html.ios-map-discovery.ios-duo-map-list .ios-duo-list-stow {
  position: absolute;
  inset: 0;
  display: grid;
  justify-items: center;
  align-items: start;
  width: 100%;
  padding: 8px 0 0;
  border: 0;
  background: transparent;
  touch-action: none;
  cursor: ns-resize;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-list-stow::before {
  content: "";
  width: 34px;
  height: 4px;
  border-radius: 4px;
  background: #929b94;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-list-stow:focus-visible {
  outline: 2px solid var(--tab-accent, #ad382a);
  outline-offset: -3px;
}
html.ios-map-discovery.ios-duo-map-list [data-ios-snap="full"] .map-a-card-head {
  position: relative;
  flex-basis: var(--duo-list-handle-height);
  height: var(--duo-list-handle-height);
  box-sizing: border-box;
  padding: 12px 12px 0;
}
html.ios-map-discovery.ios-duo-map-list .map-a-card-region.is-duo-stowed[data-ios-snap="full"] {
  --duo-list-height: var(--duo-list-handle-height);
}
html.ios-map-discovery.ios-duo-map-list .map-a-card-region.is-duo-list-dragging {
  transition: none;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-entry {
  display: grid;
  box-sizing: border-box;
  height: 73px;
  flex-shrink: 0;
  grid-template-columns: minmax(0, 1fr) 64px;
  align-items: stretch;
  border-bottom: 1px solid var(--ui-rule, #e5ded5);
  background: var(--ui-paper, #fff);
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-entry:has(.is-selected) {
  background: color-mix(in srgb, var(--ios-map-shop-color) 7%, var(--ui-paper, #fff));
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: 20px 16px 14px;
  align-content: center;
  box-sizing: border-box;
  min-height: 0;
  padding: 5px 4px 5px 10px;
  border-bottom: 0;
  gap: 3px 6px;
  min-width: 0;
  line-height: 1.25;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-entry .ios-map-shop-row {
  background: transparent;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-copy {
  display: contents;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-title {
  grid-column: 1 / -1;
  grid-row: 1;
  align-items: center;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-title strong {
  color: var(--ui-ink, #211e1b);
  font-weight: 820;
}
html.ios-map-discovery.ios-duo-map-list :is(.ios-map-shop-title strong, .ios-map-shop-hours) {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-row .ios-map-shop-meta {
  grid-area: 2 / 1;
  flex-wrap: nowrap;
  min-width: 0;
  margin: 0;
  gap: 4px;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-row .ios-map-shop-hours {
  min-width: 0;
  margin: 0;
}
html.ios-map-discovery.ios-duo-map-list :is(.ios-map-shop-row .ios-map-shop-hours, .ios-map-shop-category.is-original) {
  font-size: 8px;
  font-weight: 680;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-row .ios-map-shop-hours[hidden] {
  display: none;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-category {
  display: block;
  background: color-mix(in srgb, var(--ios-map-shop-color) 28%, var(--ui-paper, white));
  color: var(--ui-ink, #211e1b);
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-category::before {
  content: none;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-category.is-original {
  text-align: center;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-context .is-origin {
  min-width: 0;
  flex: 0 1 auto;
  cursor: inherit;
  text-decoration: none;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-schedule {
  grid-area: 3 / 1;
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-status.is-status {
  margin: 0;
  color: white;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-status.is-scheduled {
  background: var(--ui-surface, #eef2f7);
  color: var(--ui-ink, #211e1b);
}
html.ios-map-discovery.ios-duo-map-list .map-a-card-area-inline {
  flex-basis: 36px;
}
html.ios-map-discovery .ios-map-shop-photos {
  display: flex;
  flex: 0 0 auto;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-photos {
  grid-area: 2 / 2 / 4;
  align-self: center;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  width: 60px;
  height: 30px;
  gap: 1px;
  overflow: hidden;
  border-radius: 6px;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-photo {
  width: 100%;
  min-width: 0;
  height: 30px;
  border-radius: 0;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-context {
  display: contents;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, 30px);
  align-self: center;
  gap: 3px;
  padding: 0 4px;
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-actions .map-a-card-action {
  display: grid;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 100%;
  min-height: 0;
  padding: 0;
  margin: 0;
  border: 1px solid rgba(41, 35, 31, 0.1);
  border-radius: 7px;
  background: var(--ui-surface, #f6f3ef);
}
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-actions .is-x { grid-area: 1 / 1; }
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-actions .is-map { grid-area: 1 / 2; }
html.ios-map-discovery.ios-duo-map-list .ios-duo-shop-actions .ios-duo-shop-detail {
  grid-area: 2 / 1 / 3 / -1;
  color: var(--tab-accent, #ad382a);
  font-size: 11px;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-distance {
  position: static;
  min-width: 32px;
  font-size: 10px;
  font-weight: 760;
  line-height: 1;
}
html.ios-map-discovery.ios-duo-map-list .ios-map-shop-distance .map-a-distance-origin {
  line-height: 1;
}

html.android-native.ios-map-discovery.ios-duo-map-list .ios-duo-shop-entry {
  height: 82px;
}
html.android-native.ios-map-discovery.ios-duo-map-list .ios-map-shop-row {
  grid-template-rows: 22px 18px 18px;
}
html.android-native.ios-map-discovery.ios-duo-map-list .ios-map-shop-title strong {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}
html.android-native.ios-map-discovery.ios-duo-map-list .ios-map-shop-row .ios-map-shop-hours,
html.android-native.ios-map-discovery.ios-duo-map-list .ios-map-shop-distance {
  font-size: 11px;
  font-weight: 500;
  line-height: 15px;
}
html.android-native.ios-map-discovery.ios-duo-map-list .ios-map-shop-category.is-original {
  font-size: 10px;
  font-weight: 600;
}

/* The inner display uses the bottom dock and a horizontal card rail in portrait. */
html.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) {
  --duo-content-right: max(14px, env(safe-area-inset-right, 0px));
}
html.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) .ios-map-top-controls {
   left:14px; right:var(--duo-content-right); width:auto;
   display:block;
}
html.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) .ios-map-searchbar { width:100%; }
html.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) .ios-duo-map-view { display:none; }
html.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) .ios-map-chips { width:100%; margin-top:6px; }
html.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) #map-a-root {
   --map-a-card-width:min(340px, calc(100vw - 40px));
}

/* Use the map's action row as the anchor on all four large portrait tabs. */
html.ios-native.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) {
  --portrait-bar-top: var(--duo-open-header-top);
  --portrait-bar-right: var(--duo-content-right);
}
html.ios-native.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) .ios-map-top-controls {
  top: var(--portrait-bar-top);
  left: var(--duo-map-left);
}
html.ios-native.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) .ios-map-searchbar {
  width: calc(100% - var(--portrait-bar-right) + var(--duo-content-right));
}
html.ios-native.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) .app-container > .header.tab-chrome {
  height: calc(var(--portrait-bar-top) + 48px);
  min-height: calc(var(--portrait-bar-top) + 48px);
  padding: calc(var(--portrait-bar-top) + 2px) calc(var(--portrait-bar-right) + 6px) 2px calc(var(--duo-map-left) + 6px);
  border: 0 !important;
  box-shadow: none;
}
html.ios-native.ios-map-discovery.ios-large-map:not(.ios-large-map-landscape) .header.tab-chrome .tab-chrome-title {
  left: calc((100% + var(--duo-map-left) - var(--portrait-bar-right)) / 2);
}

/* The Duo's inner portrait screen reserves space beside the clock. */
html.ios-native.ios-map-discovery.ios-duo-open:not(.ios-large-map-landscape) {
  --portrait-bar-top: max(12px, calc(var(--duo-portrait-status-center-y, 48px) - 24px));
  --portrait-bar-right: max(var(--duo-content-right), var(--duo-portrait-status-right, 142px));
  --duo-portrait-map-tools-top: calc(var(--portrait-bar-top) + var(--ios-map-announcement-height, 0px) + 98px);
}
html.ios-map-discovery.ios-duo-open:not(.ios-large-map-landscape) .ios-map-tools {
  top: var(--duo-portrait-map-tools-top);
}
html.ios-map-discovery.ios-duo-open:not(.ios-large-map-landscape) .map-a-layer-control {
  top: calc(var(--duo-portrait-map-tools-top) + 56px);
}

/* The PC list shares the tablet map, with a separate dock for mouse and keyboard. */
html.ios-map-discovery.desktop-map-discovery {
  --desktop-dock-edge: 16px;
  --desktop-dock-height: 56px;
  --ios-map-nav-bottom: 30px;
  --bottom-nav-height: calc(var(--desktop-dock-height) + var(--ios-map-nav-bottom)) !important;
  --ios-map-bottom-clearance: calc(var(--bottom-nav-height) + 8px);
}
html.ios-map-discovery.desktop-map-discovery .bottom-nav {
  left: auto !important;
  right: var(--desktop-dock-edge) !important;
  width: clamp(238px, calc(100% - var(--duo-map-column) - var(--duo-map-left) - 2 * var(--desktop-dock-edge)), 354px);
  height: var(--desktop-dock-height) !important;
  gap: 8px;
}
html.ios-map-discovery.desktop-map-discovery.ios-map-active body.shop-detail-open .bottom-nav {
  visibility: visible;
}
html.ios-map-discovery.desktop-map-discovery .ios-map-nav-tabs {
  padding: 3px;
  border-radius: 28px;
  background-color: var(--tab-paper, #fff);
}
html.ios-map-discovery.desktop-map-discovery .bottom-nav .nav-item {
  min-height: 44px;
  gap: 2px;
  cursor: pointer;
}
html.ios-map-discovery.desktop-map-discovery .bottom-nav .nav-item > span { font-size: 11px !important; }
html.ios-map-discovery.desktop-map-discovery .ios-map-nav-tabs .nav-item { min-width: max-content; }
html.ios-map-discovery.desktop-map-discovery .bottom-nav #btn-nearby-center {
  flex-basis: var(--desktop-dock-height);
  width: var(--desktop-dock-height);
  height: var(--desktop-dock-height);
}
html.ios-map-discovery.desktop-map-discovery #map-a-root #map-a-location-trigger {
  top: auto;
  right: var(--desktop-dock-edge);
  bottom: var(--ios-map-bottom-clearance);
}
html.ios-map-discovery.desktop-map-discovery.ios-map-active #map .leaflet-bottom.leaflet-right {
  left: auto;
  right: var(--desktop-dock-edge);
  bottom: 6px;
}
html.ios-map-discovery.desktop-map-discovery #map .leaflet-control-attribution {
  font-size: 11px;
  line-height: 1.25;
}
html.ios-map-discovery.desktop-map-discovery .ios-map-chip-strip {
  display: flex;
  align-items: center;
  gap: 5px;
}
html.ios-map-discovery.desktop-map-discovery .ios-map-chip-strip.has-more .ios-map-lineage-rail {
  mask-image: none;
}
html.ios-map-discovery.desktop-map-discovery .ios-map-chip-strip > :is(.desktop-map-chip-prev, .ios-map-chip-next) {
  position: relative;
  inset: auto;
  display: grid;
  flex: 0 0 30px;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 0;
  transform: none;
  border: 1px solid var(--ui-rule, #e5ded5);
  border-radius: 50%;
  background: var(--ui-paper, white);
  color: var(--ui-ink, #211e1b);
  font-size: 21px;
  line-height: 1;
  cursor: pointer;
}
html.ios-map-discovery.desktop-map-discovery .ios-map-chip-strip:not(.has-overflow) > :is(.desktop-map-chip-prev, .ios-map-chip-next) {
  visibility: hidden;
}
html.ios-map-discovery.desktop-map-discovery .ios-map-chip-strip > [aria-disabled="true"] {
  opacity: .45;
  cursor: default;
}
