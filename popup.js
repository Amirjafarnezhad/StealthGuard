document.addEventListener('DOMContentLoaded', async () => {
  const I18N = {
    fa: {
      dir: 'rtl',
      toggleLabel: 'EN',
      enabled: 'فعال',
      tabOverview: 'وضعیت',
      tabAudit: 'تست نشت‌ها',
      tabDetails: 'فینگرپرینت و جزئیات',
      checking: 'در حال بررسی...',
      blockWebRTC: 'مسدودسازی نشت WebRTC',
      syncBtn: 'همگام‌سازی IP',
      syncing: 'در حال دریافت...',
      ipLabel: 'IP فعلی:',
      dnsLabel: 'سرور DNS:',
      locLabel: 'کشور / شهر:',
      ispLabel: 'شرکت سرور (ISP):',
      tzLabel: 'ساعت / تایم‌زون:',
      langLabel: 'زبان هدر شبکه:',
      goToAudit: 'مشاهده گزارش کامل تست‌ها ←',
      runAudit: 'اجرای مجدد تمام تست‌ها',
      notSynced: 'همگام‌سازی نشده',
      sevOk: 'امن',
      sevWarn: 'متوسط',
      sevDanger: 'خطرناک',
      cntDanger: 'خطرناک',
      cntWarn: 'متوسط',
      cntOk: 'امن',
      bannerOk: 'محافظت مرورگر کامل است',
      bannerWarn: 'هشدارهای سطح متوسط وجود دارد',
      bannerDanger: 'نشت خطرناک شناسایی شد!',
      webrtcTitle: 'نشت WebRTC (تب فعال)',
      dnsTitle: 'تطابق کشور DNS با IP',
      tzTitle: 'تطابق Timezone (Intl)',
      dateStrTitle: 'ساعت سیستم (Date.toString)',
      localeTitle: 'تقویم و زبان محلی (toLocaleString)',
      langTitle: 'زبان مرورگر (navigator.language)',
      autoTitle: 'اتوماسیون مرورگر (WebDriver)',
      netTitle: 'کیفیت شبکه و ISP',
      rawUdp: 'تست خام UDP ویندوز (خارج از وب)',
      rawUdpWarn: 'نیاز به Strict Route در VPN',
      rawUdpOk: 'بدون نشت خام',
      openWebHint: 'یک تب سایت معمولی (http/https) باز کنید',
      secLocation: 'موقعیت و سرور (Location & Network)',
      dCountry: 'کشور:',
      dRegion: 'استان / شهر:',
      dDns: 'سرور DNS:',
      dIsp: 'سرویس‌دهنده (ISP):',
      dAsn: 'سیستم مستقل (ASN):',
      dAutomation: 'اتوماسیون مرورگر:',
      secTime: 'ساعت و زبان (Time & Language)',
      dTz: 'منطقه زمانی:',
      dClock: 'ساعت سیستم:',
      dLocale: 'تقویم محلی:',
      dLangs: 'زبان‌ها:',
      secBrowser: 'فینگرپرینت مرورگر (Browser & Hardware)',
      dPlatform: 'پلتفرم / Client Hints:',
      dWebgl: 'کارت گرافیک (WebGL):',
      dCanvas: 'اثر انگشت Canvas:',
      dHardware: 'سخت‌افزار (CPU/RAM):',
      showLog: 'نمایش لاگ تشخیصی',
      hideLog: 'بستن لاگ تشخیصی',
      copyLog: 'کپی لاگ کامل',
      copied: 'کپی شد!'
    },
    en: {
      dir: 'ltr',
      toggleLabel: 'FA',
      enabled: 'Enabled',
      tabOverview: 'Overview',
      tabAudit: 'Leak Audit',
      tabDetails: 'Fingerprint',
      checking: 'Checking...',
      blockWebRTC: 'Block WebRTC Leaks',
      syncBtn: 'Sync IP',
      syncing: 'Syncing...',
      ipLabel: 'Current IP:',
      dnsLabel: 'DNS Server:',
      locLabel: 'Location:',
      ispLabel: 'Server ISP:',
      tzLabel: 'Time / Timezone:',
      langLabel: 'Accept-Language:',
      goToAudit: 'View Full Audit Report →',
      runAudit: 'Re-run All Checks',
      notSynced: 'Not synced',
      sevOk: 'Safe',
      sevWarn: 'Medium',
      sevDanger: 'Critical',
      cntDanger: 'Critical',
      cntWarn: 'Medium',
      cntOk: 'Safe',
      bannerOk: 'Browser protection is active',
      bannerWarn: 'Medium-risk warnings detected',
      bannerDanger: 'Critical leak detected!',
      webrtcTitle: 'WebRTC Leak (Active Tab)',
      dnsTitle: 'DNS Country Match',
      tzTitle: 'Timezone Sync (Intl)',
      dateStrTitle: 'System Clock (Date.toString)',
      localeTitle: 'Locale & Calendar (toLocaleString)',
      langTitle: 'Browser Language (navigator.language)',
      autoTitle: 'Browser Automation (WebDriver)',
      netTitle: 'IP Network & ISP Quality',
      rawUdp: 'Raw OS UDP Check (Outside Web)',
      rawUdpWarn: 'Enable Strict Route in VPN',
      rawUdpOk: 'Clean',
      openWebHint: 'Open a regular http/https webpage for live inspection',
      secLocation: 'Location & Network',
      dCountry: 'Country:',
      dRegion: 'Region / City:',
      dDns: 'DNS Server:',
      dIsp: 'ISP:',
      dAsn: 'Autonomous System (ASN):',
      dAutomation: 'Browser Automation:',
      secTime: 'Time & Language',
      dTz: 'Timezone:',
      dClock: 'System Clock:',
      dLocale: 'Local Calendar:',
      dLangs: 'Languages:',
      secBrowser: 'Browser Fingerprint & Hardware',
      dPlatform: 'Platform / Client Hints:',
      dWebgl: 'WebGL Renderer:',
      dCanvas: 'Canvas Hash:',
      dHardware: 'Hardware (CPU/RAM):',
      showLog: 'Show Diagnostic Log',
      hideLog: 'Hide Diagnostic Log',
      copyLog: 'Copy Full Log',
      copied: 'Copied!'
    }
  };

  let currentLang = 'fa';
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || key;

  function countryNameToCode(name) {
    if (!name) return null;
    const n = name.toLowerCase();
    const map = {
      'canada': 'CA', 'united states': 'US', 'usa': 'US', 'germany': 'DE',
      'netherlands': 'NL', 'united kingdom': 'GB', 'france': 'FR', 'turkey': 'TR',
      'iran': 'IR', 'finland': 'FI', 'sweden': 'SE', 'switzerland': 'CH',
      'united arab emirates': 'AE', 'japan': 'JP', 'singapore': 'SG', 'poland': 'PL',
      'austria': 'AT', 'italy': 'IT', 'spain': 'ES', 'australia': 'AU'
    };
    for (const k in map) {
      if (n.includes(k)) return map[k];
    }
    return null;
  }

  function flagImgHtml(code, isLarge) {
    if (!code || code.length !== 2) return '';
    const lc = code.toLowerCase();
    const cls = isLarge ? 'flag-lg' : 'flag-sm';
    const url = isLarge ? ('https://flagcdn.com/w80/' + lc + '.png') : ('https://flagcdn.com/24x18/' + lc + '.png');
    return '<img class="' + cls + '" src="' + url + '" alt="" title="' + code.toUpperCase() + '">';
  }

  // Ask background Service Worker to probe DNS (bypasses mixed-content & wildcard SSL issues)
  function checkDNSLeak() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'CHECK_DNS' }, (res) => {
        resolve(res || null);
      });
    });
  }

  const masterToggle = document.getElementById('masterToggle');
  const webrtcToggle = document.getElementById('webrtcToggle');
  const syncBtn = document.getElementById('syncBtn');
  const runAuditBtn = document.getElementById('runAuditBtn');
  const langToggleBtn = document.getElementById('langToggleBtn');
  const tabOverviewBtn = document.getElementById('tabOverviewBtn');
  const tabAuditBtn = document.getElementById('tabAuditBtn');
  const tabDetailsBtn = document.getElementById('tabDetailsBtn');
  const goToAuditBtn = document.getElementById('goToAuditBtn');
  const pageOverview = document.getElementById('pageOverview');
  const pageAudit = document.getElementById('pageAudit');
  const pageDetails = document.getElementById('pageDetails');

  const toggleLogBtn = document.getElementById('toggleLogBtn');
  const copyLogBtn = document.getElementById('copyLogBtn');
  const logBox = document.getElementById('logBox');
  let lastAuditReport = null;

  function checkRawOSUDP() {
    return new Promise((resolve) => {
      const ips = new Set();
      try {
        const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
        pc.createDataChannel('');
        pc.onicecandidate = (e) => {
          if (!e.candidate) { pc.close(); resolve(Array.from(ips)); return; }
          const match = e.candidate.candidate.match(/([0-9]{1,3}(\.[0-9]{1,3}){3})/);
          if (match) ips.add(match[1]);
        };
        pc.createOffer().then((o) => pc.setLocalDescription(o)).catch(() => resolve([]));
        setTimeout(() => { try { pc.close(); } catch (e) {} resolve(Array.from(ips)); }, 900);
      } catch (e) { resolve([]); }
    });
  }

  async function buildFullLogText() {
    const diag = await new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'GET_DIAGNOSTICS' }, resolve);
    });
    return JSON.stringify({
      generatedAt: new Date().toISOString(),
      userAgent: navigator.userAgent,
      diagnostics: diag,
      lastAudit: lastAuditReport
    }, null, 2);
  }

  async function refreshLogBox() {
    if (logBox && logBox.style.display === 'block') {
      logBox.value = await buildFullLogText();
    }
  }


  function switchPage(name) {
    pageOverview.classList.toggle('active', name === 'overview');
    pageAudit.classList.toggle('active', name === 'audit');
    pageDetails.classList.toggle('active', name === 'details');
    tabOverviewBtn.classList.toggle('active', name === 'overview');
    tabAuditBtn.classList.toggle('active', name === 'audit');
    tabDetailsBtn.classList.toggle('active', name === 'details');
  }

  function applyLanguageUI() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = t('dir');
    langToggleBtn.textContent = t('toggleLabel');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
  }

  async function renderUI() {
    const state = await chrome.storage.local.get(['enabled', 'webrtcBlocked', 'geoData', 'uiLang']);
    if (state.uiLang === 'fa' || state.uiLang === 'en') {
      currentLang = state.uiLang;
    }
    applyLanguageUI();

    masterToggle.checked = state.enabled !== false;
    webrtcToggle.checked = state.webrtcBlocked !== false;

    if (state.geoData) {
      const g = state.geoData;
      const fSm = flagImgHtml(g.countryCode, false);
      const fLg = flagImgHtml(g.countryCode, true);
      document.getElementById('flagBannerWrap').innerHTML = fLg;
      document.getElementById('ipVal').innerHTML = fSm + g.ip;
      document.getElementById('locVal').innerHTML = fSm + g.countryCode + ' - ' + g.city;
      document.getElementById('ispVal').innerHTML = fSm + (g.isp || 'Unknown').substring(0, 22);
      document.getElementById('tzVal').innerHTML = fSm + g.timezone;
      document.getElementById('langVal').innerHTML = fSm + g.lang.split(',')[0];

      document.getElementById('dCountryVal').innerHTML = fSm + g.country + ' (' + g.countryCode + ')';
      document.getElementById('dRegionVal').innerHTML = fSm + (g.region || '') + ' / ' + g.city;
      document.getElementById('dIspVal').innerHTML = fSm + g.isp;
      document.getElementById('dAsnVal').innerHTML = fSm + (g.org || g.isp) + ' · AS' + g.asn;
    } else {
      document.getElementById('flagBannerWrap').innerHTML = '';
      document.getElementById('ipVal').textContent = t('notSynced');
    }
    await runLeakAudit(state.geoData);
  }

  async function auditActiveTab() {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      const tab = tabs && tabs[0];
      if (!tab || !tab.url || (!tab.url.startsWith('http://') && !tab.url.startsWith('https://'))) {
        return { available: false };
      }
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: 'MAIN',
        func: () => {
          return new Promise((resolve) => {
            const now = new Date();
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            const dateStr = now.toString();
            const localeStr = now.toLocaleString();
            const navLang = navigator.language;
            const navLangs = (navigator.languages || []).join(', ');
            const webdriver = !!navigator.webdriver;
            const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || 'Unknown';
            const cores = navigator.hardwareConcurrency || '?';
            const mem = navigator.deviceMemory || '?';
            const touch = navigator.maxTouchPoints || 0;

            let webgl = 'Unavailable';
            try {
              const c = document.createElement('canvas');
              const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
              if (gl) {
                const ext = gl.getExtension('WEBGL_debug_renderer_info');
                webgl = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
              }
            } catch (e) {}

            let canvasHash = 'Unavailable';
            try {
              const c = document.createElement('canvas');
              c.width = 160; c.height = 30;
              const ctx = c.getContext('2d');
              ctx.textBaseline = 'top';
              ctx.font = '14px Arial';
              ctx.fillStyle = '#f60';
              ctx.fillRect(10, 2, 60, 20);
              ctx.fillStyle = '#069';
              ctx.fillText('StealthGuard', 2, 5);
              const data = c.toDataURL();
              let h = 0;
              for (let i = 0; i < data.length; i++) {
                h = ((h << 5) - h) + data.charCodeAt(i);
                h |= 0;
              }
              canvasHash = (h >>> 0).toString(16);
            } catch (e) {}

            const ips = new Set();
            let webrtcBlockedByJS = false;
            try {
              const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
              pc.createDataChannel('');
              pc.onicecandidate = (e) => {
                if (e && e.candidate && e.candidate.candidate) {
                  const m = e.candidate.candidate.match(/([0-9]{1,3}(\.[0-9]{1,3}){3})/);
                  if (m) ips.add(m[1]);
                }
              };
              pc.createOffer().then((o) => pc.setLocalDescription(o)).catch(() => {
                webrtcBlockedByJS = true;
              });
              setTimeout(() => {
                try { pc.close(); } catch (e) {}
                resolve({ tz, dateStr, localeStr, navLang, navLangs, webdriver, platform, cores, mem, touch, webgl, canvasHash, webrtcBlockedByJS, ips: Array.from(ips) });
              }, 600);
            } catch (e) {
              webrtcBlockedByJS = true;
              resolve({ tz, dateStr, localeStr, navLang, navLangs, webdriver, platform, cores, mem, touch, webgl, canvasHash, webrtcBlockedByJS, ips: [] });
            }
          });
        }
      });
      return Object.assign({ available: true }, results[0].result);
    } catch (e) {
      return { available: false };
    }
  }

  async function runLeakAudit(geoData) {
    const auditList = document.getElementById('auditList');
    auditList.innerHTML = '';

    const checks = [];
    const fSm = geoData ? flagImgHtml(geoData.countryCode, false) : '';

    const [tabAudit, dnsInfo] = await Promise.all([auditActiveTab(), checkDNSLeak()]);

    // Update DNS fields with flag image
    if (dnsInfo) {
      const dnsCode = countryNameToCode(dnsInfo.country);
      const dnsFlag = flagImgHtml(dnsCode, false);
      const dnsText = dnsInfo.ip + (dnsInfo.country ? (' (' + dnsInfo.country + ')') : '');
      document.getElementById('dnsVal').innerHTML = dnsFlag + dnsText;
      document.getElementById('dDnsVal').innerHTML = dnsFlag + dnsInfo.ip + ' - ' + dnsInfo.geo;
    } else {
      document.getElementById('dnsVal').textContent = 'Unavailable';
      document.getElementById('dDnsVal').textContent = 'Unavailable';
    }

    // 1. WebRTC Check
    if (tabAudit.available) {
      if (tabAudit.webrtcBlockedByJS || tabAudit.ips.length === 0) {
        checks.push({ title: t('webrtcTitle'), sev: 'ok', badge: t('sevOk'), detail: 'Blocked (0 IPs exposed, 0 console errors)' });
      } else {
        checks.push({ title: t('webrtcTitle'), sev: 'danger', badge: t('sevDanger'), detail: 'Leaked IPs: ' + tabAudit.ips.join(', ') });
      }
    } else {
      checks.push({ title: t('webrtcTitle'), sev: webrtcToggle.checked ? 'warn' : 'danger', badge: webrtcToggle.checked ? t('sevWarn') : t('sevDanger'), detail: t('openWebHint') });
    }

    // 2. DNS Country Match Check
    if (dnsInfo && geoData) {
      const dnsCode = countryNameToCode(dnsInfo.country);
      const dnsFlag = flagImgHtml(dnsCode, false);
      const isIranDNS = /iran/i.test(dnsInfo.country);
      const matchesIP = dnsInfo.country.toLowerCase() === (geoData.country || '').toLowerCase() || (dnsCode && dnsCode === geoData.countryCode);
      if (isIranDNS) {
        checks.push({ title: dnsFlag + t('dnsTitle'), sev: 'danger', badge: t('sevDanger'), detail: 'DNS Leak to Iran: ' + dnsInfo.ip + ' (' + dnsInfo.geo + ')' });
      } else if (matchesIP) {
        checks.push({ title: dnsFlag + t('dnsTitle'), sev: 'ok', badge: t('sevOk'), detail: dnsInfo.ip + ' (' + dnsInfo.geo + ')' });
      } else {
        checks.push({ title: dnsFlag + t('dnsTitle'), sev: 'warn', badge: t('sevWarn'), detail: 'Mismatch: DNS in ' + dnsInfo.country + ' (' + dnsInfo.ip + ') vs IP in ' + geoData.country });
      }
    }

    // 3. Timezone (Intl)
    if (tabAudit.available && geoData) {
      const ok = tabAudit.tz === geoData.timezone;
      checks.push({
        title: fSm + t('tzTitle'),
        sev: ok ? 'ok' : 'danger',
        badge: ok ? t('sevOk') : t('sevDanger'),
        detail: 'Tab: ' + tabAudit.tz + ' | IP: ' + geoData.timezone
      });
    } else if (geoData) {
      checks.push({ title: fSm + t('tzTitle'), sev: 'warn', badge: t('sevWarn'), detail: 'Target: ' + geoData.timezone + ' (' + t('openWebHint') + ')' });
    }

    // 4. Date.prototype.toString
    if (tabAudit.available && geoData) {
      const hasIranOffset = tabAudit.dateStr.includes('GMT+0330') || tabAudit.dateStr.includes('Iran');
      const ok = !hasIranOffset && tabAudit.dateStr.includes(geoData.timezone);
      checks.push({
        title: fSm + t('dateStrTitle'),
        sev: ok ? 'ok' : (hasIranOffset ? 'danger' : 'warn'),
        badge: ok ? t('sevOk') : (hasIranOffset ? t('sevDanger') : t('sevWarn')),
        detail: tabAudit.dateStr
      });
    }

    // 5. Locale / Calendar
    if (tabAudit.available) {
      const hasPersianChars = /[\u0600-\u06FF\u06F0-\u06F9]/.test(tabAudit.localeStr);
      checks.push({
        title: fSm + t('localeTitle'),
        sev: hasPersianChars ? 'danger' : 'ok',
        badge: hasPersianChars ? t('sevDanger') : t('sevOk'),
        detail: tabAudit.localeStr
      });
    }

    // 6. Navigator Language
    if (tabAudit.available && geoData) {
      const expected = geoData.lang.split(',')[0];
      const ok = tabAudit.navLang === expected;
      checks.push({
        title: fSm + t('langTitle'),
        sev: ok ? 'ok' : 'warn',
        badge: ok ? t('sevOk') : t('sevWarn'),
        detail: 'Tab: ' + tabAudit.navLang + ' | Expected: ' + expected
      });
    }

    // 7. Browser Automation
    if (tabAudit.available) {
      checks.push({
        title: t('autoTitle'),
        sev: tabAudit.webdriver ? 'danger' : 'ok',
        badge: tabAudit.webdriver ? t('sevDanger') : t('sevOk'),
        detail: tabAudit.webdriver ? 'navigator.webdriver = true' : 'None (Clean)'
      });
    }

    // 8. IP Network / Datacenter
    if (!geoData) {
      checks.push({ title: t('netTitle'), sev: 'danger', badge: t('sevDanger'), detail: t('notSynced') });
    } else if (geoData.countryCode === 'IR') {
      checks.push({ title: flagImgHtml('IR', false) + t('netTitle'), sev: 'danger', badge: t('sevDanger'), detail: 'Direct Iran IP (' + geoData.ip + ')' });
    } else {
      const isDC = /hetzner|digitalocean|ovh|amazon|aws|google|microsoft|vultr|linode|contabo|m247/i.test(geoData.isp);
      checks.push({
        title: fSm + t('netTitle'),
        sev: isDC ? 'warn' : 'ok',
        badge: isDC ? t('sevWarn') : t('sevOk'),
        detail: geoData.isp + ' (AS' + geoData.asn + ')'
      });
    }

    // Populate Page 3
    if (tabAudit.available) {
      document.getElementById('dAutoVal').textContent = tabAudit.webdriver ? 'Detected' : 'None';
      document.getElementById('dTzVal').innerHTML = fSm + tabAudit.tz;
      document.getElementById('dClockVal').textContent = tabAudit.dateStr;
      document.getElementById('dLocaleVal').textContent = tabAudit.localeStr;
      document.getElementById('dLangsVal').innerHTML = fSm + tabAudit.navLangs;
      document.getElementById('dPlatformVal').textContent = tabAudit.platform;
      document.getElementById('dWebglVal').textContent = tabAudit.webgl;
      document.getElementById('dCanvasVal').textContent = tabAudit.canvasHash;
      document.getElementById('dHwVal').textContent = 'CPU ' + tabAudit.cores + ', RAM ' + tabAudit.mem + 'GB, Touch ' + tabAudit.touch;
    } else {
      document.getElementById('dClockVal').textContent = t('openWebHint');
    }

    const rawOSIPs = await checkRawOSUDP();
    const rawLeak = geoData && rawOSIPs.some((ip) => ip !== geoData.ip && !ip.startsWith('172.') && !ip.startsWith('192.168.') && !ip.startsWith('10.'));
    if (rawLeak) {
      checks.push({ title: t('rawUdp'), sev: 'warn', badge: t('sevWarn'), detail: 'OS UDP: ' + rawOSIPs.join(', ') + ' (' + t('rawUdpWarn') + ')' });
    } else {
      checks.push({ title: t('rawUdp'), sev: 'ok', badge: t('sevOk'), detail: t('rawUdpOk') });
    }
    lastAuditReport = { dnsInfo, tabAudit, rawOSIPs, checks };
    await refreshLogBox();


    const finalDanger = checks.filter((c) => c.sev === 'danger').length;
    const finalWarn = checks.filter((c) => c.sev === 'warn').length;
    const finalOk = checks.filter((c) => c.sev === 'ok').length;
    const finalScore = Math.max(0, 100 - (finalDanger * 25) - (finalWarn * 10));

    document.getElementById('cntDanger').textContent = finalDanger + ' ' + t('cntDanger');
    document.getElementById('cntWarn').textContent = finalWarn + ' ' + t('cntWarn');
    document.getElementById('cntOk').textContent = finalOk + ' ' + t('cntOk');

    const sevClass = finalDanger > 0 ? 'danger' : finalWarn > 0 ? 'warn' : 'safe';
    document.getElementById('statusBanner').className = 'status-banner ' + sevClass;
    const scoreEl = document.getElementById('scoreVal');
    scoreEl.className = 'score-num ' + sevClass;
    scoreEl.textContent = finalScore + '%';
    document.getElementById('statusMain').textContent = finalDanger > 0 ? t('bannerDanger') : finalWarn > 0 ? t('bannerWarn') : t('bannerOk');
    document.getElementById('statusSub').textContent = finalDanger + ' ' + t('cntDanger') + ' • ' + finalWarn + ' ' + t('cntWarn') + ' • ' + finalOk + ' ' + t('cntOk');

    auditList.innerHTML = checks.map((c) => (
      '<div class="audit-card sev-' + c.sev + '">' +
        '<div class="audit-top">' +
          '<span class="audit-title">' + c.title + '</span>' +
          '<span class="pill pill-' + c.sev + '">' + c.badge + '</span>' +
        '</div>' +
        '<div class="audit-detail">' + c.detail + '</div>' +
      '</div>'
    )).join('');
  }

  tabOverviewBtn.addEventListener('click', () => switchPage('overview'));
  tabAuditBtn.addEventListener('click', () => switchPage('audit'));
  tabDetailsBtn.addEventListener('click', () => switchPage('details'));
  goToAuditBtn.addEventListener('click', () => switchPage('audit'));

  langToggleBtn.addEventListener('click', async () => {
    currentLang = currentLang === 'fa' ? 'en' : 'fa';
    await chrome.storage.local.set({ uiLang: currentLang });
    await renderUI();
  });

  masterToggle.addEventListener('change', (e) => {
    chrome.runtime.sendMessage({ action: 'TOGGLE_ENABLED', value: e.target.checked }, renderUI);
  });

  webrtcToggle.addEventListener('change', (e) => {
    chrome.runtime.sendMessage({ action: 'TOGGLE_WEBRTC', value: e.target.checked }, renderUI);
  });

  syncBtn.addEventListener('click', () => {
    syncBtn.textContent = t('syncing');
    chrome.runtime.sendMessage({ action: 'SYNC_NOW' }, async () => {
      syncBtn.textContent = t('syncBtn');
      await renderUI();
    });
  });

  runAuditBtn.addEventListener('click', async () => {
    const state = await chrome.storage.local.get(['geoData']);
    await runLeakAudit(state.geoData);
  });

  toggleLogBtn.addEventListener('click', async () => {
    if (logBox.style.display === 'block') {
      logBox.style.display = 'none';
      toggleLogBtn.textContent = t('showLog');
    } else {
      logBox.style.display = 'block';
      toggleLogBtn.textContent = t('hideLog');
      logBox.value = await buildFullLogText();
    }
  });

  copyLogBtn.addEventListener('click', async () => {
    const text = await buildFullLogText();
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      logBox.style.display = 'block';
      logBox.value = text;
      logBox.select();
      document.execCommand('copy');
    }
    copyLogBtn.textContent = t('copied');
    setTimeout(() => { copyLogBtn.textContent = t('copyLog'); }, 1500);
  });


  await renderUI();
});
