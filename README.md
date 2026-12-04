# StealthGuard

A lightweight Manifest V3 Chrome extension for preventing WebRTC IP leaks, synchronizing browser timezone, clock, locale, and language with your active IP address, checking DNS country alignment, and auditing your active tab's privacy and fingerprint signals.

- **Languages / زبان‌ها / Языки / 语言:** [English](#english) | [فارسی](#persian) | [Русский](#russian) | [中文](#chinese)
- **Contact:** `amirmohammad.jafarnezhad@gmail.com`

---

## Screenshots

| Overview | Leak Audit | Fingerprint & Details |
| :---: | :---: | :---: |
| ![Overview](screenshots/overview.png) | ![Leak Audit](screenshots/audit.png) | ![Fingerprint](screenshots/fingerprint.png) |

---

## Installation (Chrome Developer Mode)

1. Download or clone this repository and extract the files into a local folder.
2. Open Google Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted extension folder.

---

<a id="english"></a>
## English

**StealthGuard** helps keep your browser's regional and network signals aligned with your current connection while auditing what websites can observe in the active tab.

### Key Features
- **Dual-Layer WebRTC Protection:** Configures `chrome.privacy.network.webRTCIPHandlingPolicy` (`disable_non_proxied_udp`) and guards `RTCPeerConnection` in web pages without throwing uncaught promise errors.
- **Automatic IP-to-Timezone & Clock Sync:** Fetches current IP metadata (`ipwho.is`) and synchronizes `Intl.DateTimeFormat`, `Date.prototype.getTimezoneOffset`, `Date.prototype.toString`, and `toLocaleString` formatting.
- **Language & Geolocation Alignment:** Updates the `Accept-Language` request header, `navigator.language`, `navigator.languages`, and `navigator.geolocation` coordinates.
- **DNS Country Check:** Probes the active DNS resolver (`edns.ip-api.com`) and flags country mismatches against your IP location.
- **Active-Tab Audit & Fingerprint Inspector:** Color-coded checks (`Safe`, `Medium`, `Critical`) plus a dedicated fingerprint & details view (IP, DNS, ISP/ASN, timezone, clock, locale, WebGL, Canvas hash, and hardware specs).
- **Bilingual UI:** Switch between English (`LTR`) and Persian (`RTL`) directly from the popup.

---

<a id="persian"></a>
## فارسی

**StealthGuard** یک اکستنشن کروم مبتنی بر Manifest V3 برای جلوگیری از نشت IP از طریق WebRTC، همگام‌سازی خودکار منطقه زمانی، ساعت سیستم، تقویم محلی و زبان مرورگر با IP فعلی، بررسی تطابق کشور DNS و ممیزی وضعیت حریم خصوصی تب فعال است.

### امکانات اصلی
- **محافظت دولایه WebRTC:** تنظیم سیاست شبکه کروم (`disable_non_proxied_udp`) و کنترل `RTCPeerConnection` در صفحات وب بدون ایجاد خطای کنسول.
- **همگام‌سازی خودکار تایم‌زون و ساعت:** دریافت اطلاعات IP فعلی از `ipwho.is` و هماهنگ‌سازی `Intl.DateTimeFormat`، `Date.prototype.getTimezoneOffset`، `Date.prototype.toString` و فرمت `toLocaleString` (جلوگیری از نشت آفست و تقویم محلی).
- **هماهنگی زبان و موقعیت جغرافیایی:** تنظیم هدر `Accept-Language`، `navigator.language`، `navigator.languages` و مختصات `navigator.geolocation` متناسب با IP فعال.
- **بررسی سرور DNS:** استعلام سرور DNS فعال (`edns.ip-api.com`) و تشخیص ناهماهنگی کشور DNS با کشور IP.
- **تست نشت تب فعال و نمایش جزئیات:** گزارش رنگی (`امن`، `متوسط`، `خطرناک`) به همراه تب اختصاصی فینگرپرینت و جزئیات (IP، DNS، شرکت ارائه‌دهنده و ASN، تایم‌زون، ساعت، تقویم، WebGL، هش Canvas و مشخصات سخت‌افزاری).
- **رابط دوزبانه:** جابه‌جایی سریع بین فارسی (`راست‌به‌چپ`) و انگلیسی (`چپ‌به‌راست`) از داخل پنجره افزونه.

---

<a id="russian"></a>
## Русский

**StealthGuard** — это расширение для Chrome на базе Manifest V3 для предотвращения утечек IP через WebRTC, автоматической синхронизации часового пояса, системного времени, локали и языка браузера с текущим IP-адресом, проверки страны DNS-сервера и аудита активной вкладки.

### Основные возможности
- **Двухуровневая защита WebRTC:** Настраивает политику обработки WebRTC в Chrome (`disable_non_proxied_udp`) и перехватывает `RTCPeerConnection` на веб-страницах без необработанных ошибок Promise.
- **Автосинхронизация часового пояса и времени:** Получает данные текущего IP (`ipwho.is`) и согласует `Intl.DateTimeFormat`, `Date.prototype.getTimezoneOffset`, `Date.prototype.toString` и `toLocaleString`.
- **Согласование языка и геолокации:** Обновляет заголовок `Accept-Language`, `navigator.language`, `navigator.languages` и координаты `navigator.geolocation` под регион текущего IP.
- **Проверка DNS:** Определяет активный DNS-резолвер (`edns.ip-api.com`) и отмечает несовпадение страны DNS со страной IP.
- **Аудит активной вкладки и отпечатка:** Цветовая индикация (`Безопасно`, `Средний`, `Критично`) и вкладка с подробностями (IP, DNS, провайдер/ASN, время, календарь, WebGL, хэш Canvas и характеристики устройства).
- **Двуязычный интерфейс:** Переключение между английским (`LTR`) и персидским (`RTL`) языками в окне расширения.

---

<a id="chinese"></a>
## 中文

**StealthGuard** 是一款基于 Manifest V3 的 Chrome 扩展，用于防止 WebRTC IP 泄露、将浏览器时区、系统时间、区域设置和语言与当前 IP 自动同步、检测 DNS 国家/地区是否匹配，并对当前活动标签页进行隐私与指纹检查。

### 核心功能
- **双层 WebRTC 防护：** 配置 Chrome 的 WebRTC IP 处理策略（`disable_non_proxied_udp`），并在网页中处理 `RTCPeerConnection`，同时避免未捕获的 Promise 错误。
- **自动同步时区与时间：** 获取当前 IP 信息（`ipwho.is`），同步 `Intl.DateTimeFormat`、`Date.prototype.getTimezoneOffset`、`Date.prototype.toString` 以及 `toLocaleString` 显示。
- **语言与地理位置对齐：** 根据当前 IP 地区更新 `Accept-Language` 请求头、`navigator.language`、`navigator.languages` 以及 `navigator.geolocation` 坐标。
- **DNS 国家检测：** 查询当前 DNS 解析器（`edns.ip-api.com`），提示 DNS 地区与 IP 地区不一致的情况。
- **活动标签页审计与详情面板：** 提供分级状态提示（`安全`、`中等`、`高风险`）以及详细指纹信息（IP、DNS、运营商/ASN、时区、时间、日历、WebGL、Canvas 哈希与硬件信息）。
- **双语界面：** 支持在弹窗中一键切换英文（`LTR`）和波斯文（`RTL`）。
