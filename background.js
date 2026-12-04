const DEFAULT_STATE = {
  enabled: true,
  webrtcBlocked: true,
  autoSync: true,
  geoData: null,
  lastUpdated: null,
  logs: []
};

async function addLog(level, event, details) {
  try {
    const data = await chrome.storage.local.get({ logs: [] });
    const logs = Array.isArray(data.logs) ? data.logs : [];
    logs.push({ ts: new Date().toISOString(), level, event, details: details || null });
    await chrome.storage.local.set({ logs: logs.slice(-40) });
  } catch (e) {}
}


function applyWebRTCProtection(block) {
  return new Promise((resolve) => {
    const policy = block ? 'disable_non_proxied_udp' : 'default';
    chrome.privacy.network.webRTCIPHandlingPolicy.set(
      { value: policy, scope: 'regular' },
      () => {
        const setErr = chrome.runtime.lastError ? chrome.runtime.lastError.message : null;
        chrome.privacy.network.webRTCIPHandlingPolicy.get({}, async (res) => {
          await addLog(setErr ? 'ERROR' : 'INFO', 'WEBRTC_POLICY_SET', {
            requested: policy,
            actualValue: res ? res.value : null,
            levelOfControl: res ? res.levelOfControl : null
          });
          resolve();
        });
      }
    );
  });
}

function mapCountryToLang(code) {
  const map = {
    'US': 'en-US,en;q=0.9', 'GB': 'en-GB,en;q=0.9', 'DE': 'de-DE,de;q=0.9,en;q=0.8',
    'NL': 'nl-NL,nl;q=0.9,en;q=0.8', 'FR': 'fr-FR,fr;q=0.9,en;q=0.8', 'TR': 'tr-TR,tr;q=0.9,en;q=0.8',
    'AE': 'ar-AE,ar;q=0.9,en;q=0.8', 'FI': 'fi-FI,fi;q=0.9,en;q=0.8', 'SE': 'sv-SE,sv;q=0.9,en;q=0.8',
    'CA': 'en-CA,en;q=0.9,fr;q=0.8', 'CH': 'de-CH,de;q=0.9,en;q=0.8', 'JP': 'ja-JP,ja;q=0.9,en;q=0.8',
    'SG': 'en-SG,en;q=0.9'
  };
  return map[code] || 'en-US,en;q=0.9';
}

// DNS-Echo probe executed in Service Worker (uses HTTP edns.ip-api.com to avoid wildcard SSL failure)
async function checkDNSServer() {
  const rand = Math.random().toString(36).substring(2, 12) + Date.now().toString(36);
  const endpoints = [
    'http://' + rand + '.edns.ip-api.com/json',
    'https://edns.ip-api.com/json'
  ];

  for (const url of endpoints) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(url, { cache: 'no-store', signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) continue;
      const data = await res.json();
      if (data && data.dns && data.dns.ip) {
        const geoStr = data.dns.geo || '';
        const dnsCountry = geoStr.split(' - ')[0].trim();
        await addLog('INFO', 'DNS_PROBE_OK', { ip: data.dns.ip, geo: geoStr, source: url.startsWith('http://') ? 'http-rand' : 'https-root' });
        return {
          ip: data.dns.ip,
          geo: geoStr,
          country: dnsCountry
        };
      }
    } catch (e) {
      clearTimeout(timer);
    }
  }
  await addLog('WARN', 'DNS_PROBE_UNAVAILABLE', {});
  return null;
}

async function syncIPAndIdentity() {
  try {
    const response = await fetch('https://ipwho.is/', { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (!data.success) throw new Error('IP lookup failed');

    const geoData = {
      ip: data.ip,
      country: data.country || 'Unknown',
      countryCode: data.country_code || 'US',
      region: data.region || 'Unknown',
      city: data.city || 'Unknown',
      isp: (data.connection && data.connection.isp) ? data.connection.isp : 'Unknown',
      org: (data.connection && data.connection.org) ? data.connection.org : ((data.connection && data.connection.isp) || 'Unknown'),
      asn: (data.connection && data.connection.asn) ? String(data.connection.asn) : 'Unknown',
      timezone: (data.timezone && data.timezone.id) ? data.timezone.id : 'UTC',
      offset: (data.timezone && typeof data.timezone.offset === 'number') ? data.timezone.offset : 0,
      latitude: typeof data.latitude === 'number' ? data.latitude : 52.3676,
      longitude: typeof data.longitude === 'number' ? data.longitude : 4.9041,
      lang: mapCountryToLang(data.country_code)
    };

    await chrome.storage.local.set({ geoData, lastUpdated: Date.now() });
    await addLog('INFO', 'GEO_SYNC_OK', { ip: geoData.ip, countryCode: geoData.countryCode, timezone: geoData.timezone });
    await updateHeaderRules(geoData);
    await registerSpoofScripts();
    return geoData;
  } catch (err) {
    await addLog('ERROR', 'GEO_SYNC_FAIL', { message: err.message });
    return null;
  }
}

async function updateHeaderRules(geoData) {
  const state = await chrome.storage.local.get(DEFAULT_STATE);
  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [1] });
  if (!state.enabled || !state.autoSync || !geoData) return;

  await chrome.declarativeNetRequest.updateDynamicRules({
    addRules: [{
      id: 1,
      priority: 1,
      action: {
        type: 'modifyHeaders',
        requestHeaders: [{ header: 'Accept-Language', operation: 'set', value: geoData.lang }]
      },
      condition: {
        urlFilter: '*',
        resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest']
      }
    }]
  });
}

async function registerSpoofScripts() {
  try {
    await chrome.scripting.unregisterContentScripts({
      ids: ['stealth-spoofer-main', 'stealth-spoofer-bridge']
    });
  } catch (e) {}

  const state = await chrome.storage.local.get(DEFAULT_STATE);
  if (!state.enabled || !state.autoSync) return;

  await chrome.scripting.registerContentScripts([
    {
      id: 'stealth-spoofer-main',
      js: ['spoof.js'],
      matches: ['http://*/*', 'https://*/*'],
      runAt: 'document_start',
      world: 'MAIN',
      allFrames: true
    },
    {
      id: 'stealth-spoofer-bridge',
      js: ['bridge.js'],
      matches: ['http://*/*', 'https://*/*'],
      runAt: 'document_start',
      world: 'ISOLATED',
      allFrames: true
    }
  ]);
}

chrome.webNavigation.onCommitted.addListener(async (details) => {
  if (!details.url || (!details.url.startsWith('http://') && !details.url.startsWith('https://'))) return;
  const state = await chrome.storage.local.get(DEFAULT_STATE);
  if (!state.enabled || !state.geoData) return;
  const payload = Object.assign({}, state.geoData, { webrtcBlocked: state.webrtcBlocked !== false });
  chrome.scripting.executeScript({
    target: { tabId: details.tabId, frameIds: [details.frameId] },
    world: 'MAIN',
    injectImmediately: true,
    func: (data) => { window.__STEALTH_CONFIG__ = data; },
    args: [payload]
  }).catch(() => {});
});


async function getDiagnostics() {
  const state = await chrome.storage.local.get(DEFAULT_STATE);
  const webrtcPolicy = await new Promise((resolve) => {
    chrome.privacy.network.webRTCIPHandlingPolicy.get({}, (res) => {
      resolve({
        value: res ? res.value : null,
        levelOfControl: res ? res.levelOfControl : null,
        error: chrome.runtime.lastError ? chrome.runtime.lastError.message : null
      });
    });
  });
  let scripts = [];
  try {
    const reg = await chrome.scripting.getRegisteredContentScripts();
    scripts = reg.map((s) => ({ id: s.id, world: s.world, runAt: s.runAt }));
  } catch (e) { scripts = [{ error: e.message }]; }
  let dnrRulesCount = 0;
  try {
    const rules = await chrome.declarativeNetRequest.getDynamicRules();
    dnrRulesCount = rules.length;
  } catch (e) {}
  return { state: { enabled: state.enabled, webrtcBlocked: state.webrtcBlocked, geoData: state.geoData }, webrtcPolicy, registeredScripts: scripts, dnrRulesCount, logs: state.logs || [] };
}


chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'SYNC_NOW') {
    syncIPAndIdentity().then(sendResponse);
    return true;
  }
  if (msg.action === 'CHECK_DNS') {
    checkDNSServer().then(sendResponse);
    return true;
  }
  if (msg.action === 'TOGGLE_WEBRTC') {
    chrome.storage.local.set({ webrtcBlocked: msg.value }).then(async () => {
      await applyWebRTCProtection(msg.value);
      sendResponse({ ok: true });
    });
    return true;
  }
  if (msg.action === 'TOGGLE_ENABLED') {
    chrome.storage.local.set({ enabled: msg.value }).then(async () => {
      const state = await chrome.storage.local.get(DEFAULT_STATE);
      await applyWebRTCProtection(msg.value && state.webrtcBlocked);
      await updateHeaderRules(state.geoData);
      await registerSpoofScripts();
      sendResponse({ ok: true });
    });
    return true;
  }

  if (msg.action === 'GET_DIAGNOSTICS') {
    getDiagnostics().then(sendResponse);
    return true;
  }

});

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.storage.local.set(DEFAULT_STATE);
  await addLog('INFO', 'EXTENSION_INSTALLED', {});
  await applyWebRTCProtection(true);
  await syncIPAndIdentity();
});

chrome.runtime.onStartup.addListener(async () => {
  const state = await chrome.storage.local.get(DEFAULT_STATE);
  await applyWebRTCProtection(state.enabled && state.webrtcBlocked);
  await syncIPAndIdentity();
});
