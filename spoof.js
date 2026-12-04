(function() {
  if (window.__STEALTH_GUARD_ACTIVE__) return;
  window.__STEALTH_GUARD_ACTIVE__ = true;

  const FALLBACK_CONFIG = {
    timezone: 'Europe/Amsterdam',
    offset: 3600,
    latitude: 52.3676,
    longitude: 4.9041,
    lang: 'en-US,en;q=0.9',
    webrtcBlocked: true
  };

  window.addEventListener('__STEALTH_CONFIG_UPDATE__', (e) => {
    if (e && e.detail) {
      window.__STEALTH_CONFIG__ = e.detail;
    }
  });

  const getConfig = () => window.__STEALTH_CONFIG__ || FALLBACK_CONFIG;
  const getPrimaryLocale = () => {
    const raw = (getConfig().lang || 'en-US').split(',')[0].trim();
    return raw || 'en-US';
  };

  // 1. Silent Layer-2 WebRTC JS Blocker (Zero Uncaught Promise Rejections)
  const OriginalRTCPeerConnection = window.RTCPeerConnection || window.webkitRTCPeerConnection;
  if (OriginalRTCPeerConnection) {
    const BlockedRTCPeerConnection = function(config, constraints) {
      const cfg = getConfig();
      if (cfg.webrtcBlocked !== false) {
        const listeners = {};
        const stub = {
          iceConnectionState: 'completed',
          iceGatheringState: 'complete',
          signalingState: 'stable',
          connectionState: 'closed',
          localDescription: null,
          remoteDescription: null,
          onicecandidate: null,
          onicegatheringstatechange: null,
          createDataChannel: () => ({
            readyState: 'closed',
            close: () => {},
            send: () => {},
            addEventListener: () => {},
            removeEventListener: () => {}
          }),
          createOffer: () => Promise.resolve({ type: 'offer', sdp: '' }),
          createAnswer: () => Promise.resolve({ type: 'answer', sdp: '' }),
          setLocalDescription: function(desc) {
            this.localDescription = desc || { type: 'offer', sdp: '' };
            setTimeout(() => {
              const evt = { candidate: null };
              if (typeof this.onicecandidate === 'function') {
                try { this.onicecandidate(evt); } catch (e) {}
              }
              if (listeners.icecandidate) {
                listeners.icecandidate.forEach((fn) => {
                  try { fn(evt); } catch (e) {}
                });
              }
            }, 10);
            return Promise.resolve();
          },
          setRemoteDescription: function(desc) {
            this.remoteDescription = desc || null;
            return Promise.resolve();
          },
          addIceCandidate: () => Promise.resolve(),
          getStats: () => Promise.resolve(new Map()),
          close: () => {},
          addEventListener: (type, fn) => {
            if (!listeners[type]) listeners[type] = [];
            if (typeof fn === 'function') listeners[type].push(fn);
          },
          removeEventListener: (type, fn) => {
            if (listeners[type]) {
              listeners[type] = listeners[type].filter((f) => f !== fn);
            }
          }
        };
        return stub;
      }
      return new OriginalRTCPeerConnection(config, constraints);
    };
    BlockedRTCPeerConnection.prototype = OriginalRTCPeerConnection.prototype;
    window.RTCPeerConnection = BlockedRTCPeerConnection;
    if (window.webkitRTCPeerConnection) {
      window.webkitRTCPeerConnection = BlockedRTCPeerConnection;
    }
  }

  // 2. Intl.DateTimeFormat spoof
  const OriginalDateTimeFormat = Intl.DateTimeFormat;
  const SpoofedDateTimeFormat = function(locales, options) {
    const cfg = getConfig();
    const opts = Object.assign({}, options);
    if (!opts.timeZone) {
      opts.timeZone = cfg.timezone;
    }
    const loc = locales || getPrimaryLocale();
    return new OriginalDateTimeFormat(loc, opts);
  };
  SpoofedDateTimeFormat.prototype = OriginalDateTimeFormat.prototype;
  SpoofedDateTimeFormat.supportedLocalesOf = OriginalDateTimeFormat.supportedLocalesOf.bind(OriginalDateTimeFormat);
  Intl.DateTimeFormat = SpoofedDateTimeFormat;

  function formatGMTOffset(offsetSeconds) {
    const sign = offsetSeconds >= 0 ? '+' : '-';
    const absMin = Math.floor(Math.abs(offsetSeconds) / 60);
    const hh = String(Math.floor(absMin / 60)).padStart(2, '0');
    const mm = String(absMin % 60).padStart(2, '0');
    return 'GMT' + sign + hh + mm;
  }

  function getShiftedParts(dateObj) {
    const cfg = getConfig();
    const fmt = new OriginalDateTimeFormat('en-US', {
      timeZone: cfg.timezone,
      weekday: 'short',
      month: 'short',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const parts = {};
    fmt.formatToParts(dateObj).forEach((p) => { parts[p.type] = p.value; });
    if (parts.hour === '24') parts.hour = '00';
    return parts;
  }

  // 3. Date.prototype formatters
  Date.prototype.getTimezoneOffset = function() {
    const cfg = getConfig();
    return -(cfg.offset / 60);
  };

  Date.prototype.toDateString = function() {
    if (isNaN(this.getTime())) return 'Invalid Date';
    const p = getShiftedParts(this);
    return p.weekday + ' ' + p.month + ' ' + p.day + ' ' + p.year;
  };

  Date.prototype.toTimeString = function() {
    if (isNaN(this.getTime())) return 'Invalid Date';
    const cfg = getConfig();
    const p = getShiftedParts(this);
    return p.hour + ':' + p.minute + ':' + p.second + ' ' + formatGMTOffset(cfg.offset) + ' (' + cfg.timezone + ')';
  };

  Date.prototype.toString = function() {
    if (isNaN(this.getTime())) return 'Invalid Date';
    return this.toDateString() + ' ' + this.toTimeString();
  };

  Date.prototype.toLocaleString = function(locales, options) {
    if (isNaN(this.getTime())) return 'Invalid Date';
    const cfg = getConfig();
    const opts = Object.assign({ timeZone: cfg.timezone }, options);
    return new OriginalDateTimeFormat(locales || getPrimaryLocale(), opts).format(this);
  };

  Date.prototype.toLocaleDateString = function(locales, options) {
    if (isNaN(this.getTime())) return 'Invalid Date';
    const cfg = getConfig();
    const opts = Object.assign({ timeZone: cfg.timezone, year: 'numeric', month: 'numeric', day: 'numeric' }, options);
    return new OriginalDateTimeFormat(locales || getPrimaryLocale(), opts).format(this);
  };

  Date.prototype.toLocaleTimeString = function(locales, options) {
    if (isNaN(this.getTime())) return 'Invalid Date';
    const cfg = getConfig();
    const opts = Object.assign({ timeZone: cfg.timezone, hour: '2-digit', minute: '2-digit', second: '2-digit' }, options);
    return new OriginalDateTimeFormat(locales || getPrimaryLocale(), opts).format(this);
  };

  // 4. Navigator language & languages spoof
  try {
    Object.defineProperty(Navigator.prototype, 'language', {
      get: () => getPrimaryLocale(),
      configurable: true
    });
    Object.defineProperty(Navigator.prototype, 'languages', {
      get: () => {
        const primary = getPrimaryLocale();
        return primary.startsWith('en') ? [primary, 'en'] : [primary, 'en-US', 'en'];
      },
      configurable: true
    });
  } catch (e) {}

  // 5. Geolocation spoof
  if (navigator.geolocation) {
    const mockPosition = () => {
      const cfg = getConfig();
      return {
        coords: {
          latitude: cfg.latitude + (Math.random() - 0.5) * 0.01,
          longitude: cfg.longitude + (Math.random() - 0.5) * 0.01,
          accuracy: 35,
          altitude: null,
          altitudeAccuracy: null,
          heading: null,
          speed: null
        },
        timestamp: Date.now()
      };
    };
    navigator.geolocation.getCurrentPosition = function(success) {
      if (typeof success === 'function') setTimeout(() => success(mockPosition()), 50);
    };
    navigator.geolocation.watchPosition = function(success) {
      if (typeof success === 'function') setTimeout(() => success(mockPosition()), 50);
      return 1;
    };
  }
})();
