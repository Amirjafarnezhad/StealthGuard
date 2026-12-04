(function() {
  chrome.storage.local.get(['enabled', 'webrtcBlocked', 'geoData'], (state) => {
    if (state && state.enabled && state.geoData) {
      const payload = Object.assign({}, state.geoData, {
        webrtcBlocked: state.webrtcBlocked !== false
      });
      window.dispatchEvent(new CustomEvent('__STEALTH_CONFIG_UPDATE__', {
        detail: payload
      }));
    }
  });
})();
