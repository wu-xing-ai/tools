(() => {
  'use strict';

  const LOCAL_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const LANG_STORAGE_KEY = 'timestamp-converter:lang';

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: '时间戳转换 · Unix 时间戳在线工具',
      metaDesc: '简洁现代的 Unix 时间戳与日期时间在线双向转换工具，支持实时时间戳、秒/毫秒自动识别、多时区切换、快捷预设与批量转换。',
      brandTitle: '时间戳转换',
      brandBadge: '本地实时计算',
      navAria: '站点导航',
      langAria: '语言切换',
      devLink: '开发人员',
      devTitle: '访问开发人员主页',
      liveSectionAria: '当前实时 Unix 时间戳',
      liveTitle: '当前 Unix 时间戳',
      liveRunning: '实时运行中',
      livePaused: '已暂停',
      btnPause: '暂停',
      btnResume: '继续',
      btnUseNow: '填入下方转换',
      liveSecLabel: '秒级时间戳 (Seconds · 10位)',
      liveMsLabel: '毫秒级时间戳 (Milliseconds · 13位)',
      liveLocalLabel: '当前本地时间 / UTC',
      btnCopy: '复制',
      btnCopyIso: '复制 ISO',
      tsSectionAria: '时间戳转日期时间',
      tsTitle: '时间戳 → 日期时间',
      tsInputLabel: 'Unix 时间戳',
      tsInputPlaceholder: '输入 10 位秒或 13 位毫秒时间戳，如 1700000000',
      tsUnitAria: '时间戳单位',
      unitAuto: '自动识别',
      unitSec: '秒 (s)',
      unitMs: '毫秒 (ms)',
      tsTzLabel: '目标时区',
      presetsAria: '快捷时间预设',
      presetNow: '当前时间',
      presetToday: '今日 00:00',
      preset1h: '+1 小时',
      preset1d: '+1 天',
      preset7d: '+7 天',
      tsResultAria: '时间戳转换结果',
      resFormatted: '格式化时间',
      resUtc: 'UTC 时间',
      resRelative: '相对时间',
      resMeta: '日期详情',
      dtSectionAria: '日期时间转时间戳',
      dtTitle: '日期时间 → 时间戳',
      dtBadge: '双向同步',
      dtPickerLabel: '日期时间选择（精确到秒 + 毫秒）',
      msTitle: '毫秒 (0-999)',
      msAria: '毫秒',
      dtTextLabel: '或直接输入日期字符串',
      dtTextPlaceholder: '例如 2026-05-01 08:30:00 或 2026-05-01T00:30:00Z',
      dtTzLabel: '输入时间所属时区（字符串未含时区时生效）',
      dtResultAria: '日期转换结果',
      resSec: '秒级时间戳 (s)',
      resMs: '毫秒级时间戳 (ms)',
      batchSectionAria: '批量时间戳转换',
      batchTitle: '批量转换（时间戳 / 日期混合识别）',
      batchSubtitle: '每行一条，自动识别秒/毫秒时间戳或日期字符串，同步按所选时区转换。',
      batchTzAria: '批量转换时区',
      batchInputLabel: '批量输入（每行一个值）',
      batchOutputLabel: '转换结果',
      batchPlaceholder: '在左侧输入时间戳或日期后，此处将实时显示转换结果...',
      btnPaste: '粘贴',
      btnClear: '清空',
      btnSample: '填入示例',
      btnBatchCopy: '复制全部结果',
      footerNote: '所有时间戳与时区换算均在浏览器本地实时计算，不上传任何数据。',
      // Dynamic messages
      toastCopied: '已复制到剪贴板',
      toastEmptyCopy: '暂无可复制的内容',
      toastCopyFail: '复制失败，请手动复制',
      toastFilledNow: '已填入当前秒级时间戳',
      toastPasteFail: '无法读取剪贴板，请直接按 Ctrl+V 粘贴',
      toastBatchCopied: '已复制全部批量转换结果',
      tsIdle: '输入时间戳后将实时转换',
      tsErrFormat: '格式错误',
      tsErrNumber: '请输入有效的数字时间戳（支持正负整数或小数）',
      tsErrRange: '数值超出有效范围',
      tsErrDateRange: '时间戳超出 JavaScript Date 可表示范围（±8.64×10¹⁵ ms）',
      tsAutoPrefix: (u) => `自动识别：${u}`,
      tsOk: (u, tz) => `解析成功（${u} · 时区 ${tz}）`,
      dtIdle: '选择或输入日期时间即可实时换算',
      dtErrPicker: '日期选择器格式无效',
      dtErrFieldRange: '日期或时间字段超出合法范围',
      dtErrParse: '无法解析该日期时间',
      dtErrFormat: '无法识别日期格式，示例：2026-05-01 08:30:00 或 ISO 8601',
      dtOkPicker: (tz) => `按时区 ${tz} 换算成功`,
      dtOkText: (tz) => `解析成功（参考时区 ${tz}）`,
      dtOkPreset: (tz) => `已应用预设（时区 ${tz}）`,
      dtOkInit: (tz) => `已初始化为当前时间（${tz}）`,
      batchCount: (n) => `${n} 条`,
      batchErrPrefix: '[错误]',
      weekdays: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
      metaFmt: (wk, doy, isLeap, off) => `${wk} · 第 ${doy} 天 · ${isLeap ? '闰年' : '平年'} · UTC${off}`,
      relJustNow: '刚刚',
      relFmt: (n, unit, isPast) => {
        const units = { s: '秒', m: '分钟', h: '小时', d: '天', mo: '个月', y: '年' };
        return `${n} ${units[unit]}${isPast ? '前' : '后'}`;
      },
      timezones: [
        { value: 'local', label: `本地时区 (${LOCAL_TZ})` },
        { value: 'UTC', label: 'UTC · 协调世界时 (UTC+0)' },
        { value: 'Asia/Shanghai', label: 'Asia/Shanghai · 北京时间 (UTC+8)' },
        { value: 'Asia/Tokyo', label: 'Asia/Tokyo · 东京时间 (UTC+9)' },
        { value: 'Asia/Singapore', label: 'Asia/Singapore · 新加坡 (UTC+8)' },
        { value: 'America/New_York', label: 'America/New_York · 纽约时间' },
        { value: 'America/Los_Angeles', label: 'America/Los_Angeles · 洛杉矶时间' },
        { value: 'Europe/London', label: 'Europe/London · 伦敦时间' },
        { value: 'Europe/Paris', label: 'Europe/Paris · 巴黎时间' },
        { value: 'Australia/Sydney', label: 'Australia/Sydney · 悉尼时间' }
      ]
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Timestamp Converter · Online Unix Epoch Tool',
      metaDesc: 'Clean, modern bidirectional Unix timestamp and date/time converter with live epoch clock, auto s/ms detection, timezone selector, quick presets, and batch mode.',
      brandTitle: 'Timestamp Converter',
      brandBadge: 'Local & Instant',
      navAria: 'Site navigation',
      langAria: 'Language switcher',
      devLink: 'Developer',
      devTitle: 'Visit Developer Homepage',
      liveSectionAria: 'Current Live Unix Timestamp',
      liveTitle: 'Current Unix Timestamp',
      liveRunning: 'Live',
      livePaused: 'Paused',
      btnPause: 'Pause',
      btnResume: 'Resume',
      btnUseNow: 'Use in Converter',
      liveSecLabel: 'Seconds (10 digits)',
      liveMsLabel: 'Milliseconds (13 digits)',
      liveLocalLabel: 'Current Local Time / UTC',
      btnCopy: 'Copy',
      btnCopyIso: 'Copy ISO',
      tsSectionAria: 'Timestamp to Date/Time',
      tsTitle: 'Timestamp → Date/Time',
      tsInputLabel: 'Unix Timestamp',
      tsInputPlaceholder: 'Enter 10-digit s or 13-digit ms timestamp, e.g. 1700000000',
      tsUnitAria: 'Timestamp unit',
      unitAuto: 'Auto-detect',
      unitSec: 'Seconds (s)',
      unitMs: 'Milliseconds (ms)',
      tsTzLabel: 'Target Timezone',
      presetsAria: 'Quick time presets',
      presetNow: 'Now',
      presetToday: 'Today 00:00',
      preset1h: '+1 Hour',
      preset1d: '+1 Day',
      preset7d: '+7 Days',
      tsResultAria: 'Timestamp conversion results',
      resFormatted: 'Formatted Time',
      resUtc: 'UTC Time',
      resRelative: 'Relative Time',
      resMeta: 'Date Details',
      dtSectionAria: 'Date/Time to Timestamp',
      dtTitle: 'Date/Time → Timestamp',
      dtBadge: 'Two-way Sync',
      dtPickerLabel: 'Date & Time Picker (Seconds + ms)',
      msTitle: 'Milliseconds (0-999)',
      msAria: 'Milliseconds',
      dtTextLabel: 'Or Enter Date/Time String',
      dtTextPlaceholder: 'e.g. 2026-05-01 08:30:00 or 2026-05-01T00:30:00Z',
      dtTzLabel: 'Input Timezone (used when string has no offset)',
      dtResultAria: 'Date conversion results',
      resSec: 'Seconds (s)',
      resMs: 'Milliseconds (ms)',
      batchSectionAria: 'Batch Timestamp Converter',
      batchTitle: 'Batch Converter (Mixed Timestamps & Dates)',
      batchSubtitle: 'One value per line. Auto-detects seconds/ms timestamps or date strings in the selected timezone.',
      batchTzAria: 'Batch timezone',
      batchInputLabel: 'Batch Input (one per line)',
      batchOutputLabel: 'Converted Output',
      batchPlaceholder: 'Enter timestamps or dates on the left to see live results here...',
      btnPaste: 'Paste',
      btnClear: 'Clear',
      btnSample: 'Sample',
      btnBatchCopy: 'Copy All Results',
      footerNote: 'All timestamp and timezone calculations run locally in your browser. No data is uploaded.',
      // Dynamic messages
      toastCopied: 'Copied to clipboard',
      toastEmptyCopy: 'Nothing to copy',
      toastCopyFail: 'Copy failed, please copy manually',
      toastFilledNow: 'Filled current Unix timestamp (s)',
      toastPasteFail: 'Clipboard access denied, press Ctrl+V to paste',
      toastBatchCopied: 'Copied all batch results',
      tsIdle: 'Enter a Unix timestamp to convert in real time',
      tsErrFormat: 'Invalid format',
      tsErrNumber: 'Please enter a valid numeric timestamp (integer or decimal)',
      tsErrRange: 'Numeric value out of range',
      tsErrDateRange: 'Timestamp exceeds JavaScript Date range (±8.64×10¹⁵ ms)',
      tsAutoPrefix: (u) => `Auto: ${u}`,
      tsOk: (u, tz) => `Parsed (${u} · ${tz})`,
      dtIdle: 'Pick or enter a date/time to convert in real time',
      dtErrPicker: 'Invalid date picker value',
      dtErrFieldRange: 'Date or time field out of valid range',
      dtErrParse: 'Unable to parse this date/time',
      dtErrFormat: 'Unrecognized date format, e.g. 2026-05-01 08:30:00 or ISO 8601',
      dtOkPicker: (tz) => `Converted in ${tz}`,
      dtOkText: (tz) => `Parsed (timezone ${tz})`,
      dtOkPreset: (tz) => `Preset applied (${tz})`,
      dtOkInit: (tz) => `Initialized to current time (${tz})`,
      batchCount: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
      batchErrPrefix: '[Error]',
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      metaFmt: (wk, doy, isLeap, off) => `${wk} · Day ${doy} · ${isLeap ? 'Leap year' : 'Common year'} · UTC${off}`,
      relJustNow: 'just now',
      relFmt: (n, unit, isPast) => {
        const units = { s: 'sec', m: 'min', h: 'hr', d: 'day', mo: 'mo', y: 'yr' };
        const label = n === 1 || unit === 's' || unit === 'm' || unit === 'mo' ? units[unit] : `${units[unit]}s`;
        return isPast ? `${n} ${label} ago` : `in ${n} ${label}`;
      },
      timezones: [
        { value: 'local', label: `Local (${LOCAL_TZ})` },
        { value: 'UTC', label: 'UTC · Coordinated Universal Time (UTC+0)' },
        { value: 'Asia/Shanghai', label: 'Asia/Shanghai · Beijing (UTC+8)' },
        { value: 'Asia/Tokyo', label: 'Asia/Tokyo · Tokyo (UTC+9)' },
        { value: 'Asia/Singapore', label: 'Asia/Singapore · Singapore (UTC+8)' },
        { value: 'America/New_York', label: 'America/New_York · New York' },
        { value: 'America/Los_Angeles', label: 'America/Los_Angeles · Los Angeles' },
        { value: 'Europe/London', label: 'Europe/London · London' },
        { value: 'Europe/Paris', label: 'Europe/Paris · Paris' },
        { value: 'Australia/Sydney', label: 'Australia/Sydney · Sydney' }
      ]
    }
  };

  let currentLang = detectInitialLang();
  let dtStatusMode = 'init'; // 'init' | 'picker' | 'text' | 'preset' | 'idle'

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').toLowerCase();
      if (q === 'zh' || q === 'en') return q;
    } catch {}
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch {}
    const nav = (navigator.language || '').toLowerCase();
    return nav.startsWith('zh') ? 'zh' : 'en';
  }

  function t() {
    return I18N[currentLang];
  }

  // DOM references
  const liveSecEl = document.getElementById('live-sec');
  const liveMsEl = document.getElementById('live-ms');
  const liveLocalEl = document.getElementById('live-local');
  const liveIsoEl = document.getElementById('live-iso');
  const liveStatusEl = document.getElementById('live-status');
  const liveStatusTextEl = document.getElementById('live-status-text');
  const btnToggleLive = document.getElementById('btn-toggle-live');
  const btnToggleLiveText = document.getElementById('btn-toggle-live-text');
  const iconPause = document.getElementById('icon-pause');
  const iconPlay = document.getElementById('icon-play');
  const btnUseNow = document.getElementById('btn-use-now');

  const tsInput = document.getElementById('ts-input');
  const tsUnitSelect = document.getElementById('ts-unit');
  const tsTimezoneSelect = document.getElementById('ts-timezone');
  const tsDetectedUnitEl = document.getElementById('ts-detected-unit');
  const tsStatusEl = document.getElementById('ts-status');
  const tsStatusTextEl = document.getElementById('ts-status-text');
  const resTsFormatted = document.getElementById('res-ts-formatted');
  const resTsIso = document.getElementById('res-ts-iso');
  const resTsUtc = document.getElementById('res-ts-utc');
  const resTsRelative = document.getElementById('res-ts-relative');
  const resTsMeta = document.getElementById('res-ts-meta');

  const dtPicker = document.getElementById('dt-picker');
  const dtMsInput = document.getElementById('dt-ms');
  const dtText = document.getElementById('dt-text');
  const dtTimezoneSelect = document.getElementById('dt-timezone');
  const dtStatusEl = document.getElementById('dt-status');
  const dtStatusTextEl = document.getElementById('dt-status-text');
  const resDtSec = document.getElementById('res-dt-sec');
  const resDtMs = document.getElementById('res-dt-ms');
  const resDtIso = document.getElementById('res-dt-iso');
  const resDtRelative = document.getElementById('res-dt-relative');

  const batchTimezoneSelect = document.getElementById('batch-timezone');
  const batchInput = document.getElementById('batch-input');
  const batchOutput = document.getElementById('batch-output');
  const batchCount = document.getElementById('batch-count');
  const btnBatchCopy = document.getElementById('btn-batch-copy');
  const toastEl = document.getElementById('toast');

  let liveRunning = true;
  let liveTimer = null;
  let toastTimer = null;
  let latestBatchText = '';

  function resolveTz(val) {
    return val === 'local' ? LOCAL_TZ : val;
  }

  function pad(num, len = 2) {
    return String(Math.abs(Math.trunc(num))).padStart(len, '0');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2000);
  }

  async function copyText(text, label) {
    const dict = t();
    if (!text || text === '--') {
      showToast(dict.toastEmptyCopy);
      return;
    }
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(label || dict.toastCopied);
    } catch {
      showToast(dict.toastCopyFail);
    }
  }

  function populateTimezoneSelects() {
    const tzList = t().timezones;
    [tsTimezoneSelect, dtTimezoneSelect, batchTimezoneSelect].forEach((sel) => {
      const prev = sel.value || 'local';
      sel.innerHTML = '';
      tzList.forEach((tz) => {
        const opt = document.createElement('option');
        opt.value = tz.value;
        opt.textContent = tz.label;
        sel.appendChild(opt);
      });
      sel.value = prev;
    });
  }

  function syncLiveStatusText() {
    const dict = t();
    if (liveRunning) {
      liveStatusEl.className = 'status-pill is-running';
      liveStatusTextEl.textContent = dict.liveRunning;
      btnToggleLiveText.textContent = dict.btnPause;
      iconPause.classList.remove('hidden');
      iconPlay.classList.add('hidden');
    } else {
      liveStatusEl.className = 'status-pill is-paused';
      liveStatusTextEl.textContent = dict.livePaused;
      btnToggleLiveText.textContent = dict.btnResume;
      iconPause.classList.add('hidden');
      iconPlay.classList.remove('hidden');
    }
  }

  function applyLanguage(lang, persist = true) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, currentLang);
      } catch {}
    }

    const dict = t();
    document.documentElement.lang = dict.htmlLang;
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.dataset.i18nAriaLabel;
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    populateTimezoneSelects();
    syncLiveStatusText();
    renderTsConversion();

    // Re-render Date/Time converter without wiping user input
    if (dtText.value.trim()) {
      if (dtStatusMode === 'picker' && dtPicker.value) {
        renderDtFromPicker();
      } else {
        renderDtFromText();
      }
    } else if (dtPicker.value) {
      renderDtFromPicker();
    } else {
      setDtResults(null);
    }

    renderBatch();
  }

  // Extract date parts in a specific IANA timezone
  function getPartsInTimezone(date, timeZone) {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    });
    const parts = {};
    for (const part of formatter.formatToParts(date)) {
      if (part.type !== 'literal') {
        parts[part.type] = part.value;
      }
    }
    const hour = parts.hour === '24' ? '00' : parts.hour;
    return {
      year: Number(parts.year),
      month: Number(parts.month),
      day: Number(parts.day),
      hour: Number(hour),
      minute: Number(parts.minute),
      second: Number(parts.second),
      ms: date.getUTCMilliseconds()
    };
  }

  function getTimezoneOffsetMinutes(date, timeZone) {
    const p = getPartsInTimezone(date, timeZone);
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const actualSec = Math.floor(date.getTime() / 1000) * 1000;
    return Math.round((asUtc - actualSec) / 60000);
  }

  function formatOffset(offsetMinutes) {
    if (offsetMinutes === 0) return 'Z';
    const sign = offsetMinutes > 0 ? '+' : '-';
    const abs = Math.abs(offsetMinutes);
    const h = pad(Math.floor(abs / 60));
    const m = pad(abs % 60);
    return `${sign}${h}:${m}`;
  }

  function formatDateInTimezone(date, timeZone, includeMs = true) {
    const p = getPartsInTimezone(date, timeZone);
    const base = `${String(p.year).padStart(4, '0')}-${pad(p.month)}-${pad(p.day)} ${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}`;
    return includeMs ? `${base}.${pad(p.ms, 3)}` : base;
  }

  function formatIsoInTimezone(date, timeZone) {
    const p = getPartsInTimezone(date, timeZone);
    const offset = getTimezoneOffsetMinutes(date, timeZone);
    return `${String(p.year).padStart(4, '0')}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}.${pad(p.ms, 3)}${formatOffset(offset)}`;
  }

  function formatRelativeTime(targetMs, nowMs = Date.now()) {
    const dict = t();
    const diffSec = Math.round((targetMs - nowMs) / 1000);
    const absSec = Math.abs(diffSec);
    if (absSec < 5) return dict.relJustNow;

    const isPast = diffSec < 0;
    if (absSec < 60) return dict.relFmt(absSec, 's', isPast);
    const absMin = Math.floor(absSec / 60);
    if (absMin < 60) return dict.relFmt(absMin, 'm', isPast);
    const absHour = Math.floor(absMin / 60);
    if (absHour < 24) return dict.relFmt(absHour, 'h', isPast);
    const absDay = Math.floor(absHour / 24);
    if (absDay < 30) return dict.relFmt(absDay, 'd', isPast);
    const absMonth = Math.floor(absDay / 30);
    if (absMonth < 12) return dict.relFmt(absMonth, 'mo', isPast);
    const years = Number((absDay / 365.25).toFixed(1).replace(/\.0$/, ''));
    return dict.relFmt(years, 'y', isPast);
  }

  function getDateMetaInTimezone(date, timeZone) {
    const dict = t();
    const p = getPartsInTimezone(date, timeZone);
    const utcMid = new Date(Date.UTC(p.year, p.month - 1, p.day));
    const weekday = dict.weekdays[utcMid.getUTCDay()];
    const yearStart = Date.UTC(p.year, 0, 1);
    const dayOfYear = Math.floor((utcMid.getTime() - yearStart) / 86400000) + 1;
    const isLeap = (p.year % 4 === 0 && p.year % 100 !== 0) || p.year % 400 === 0;
    const offsetStr = formatOffset(getTimezoneOffsetMinutes(date, timeZone));
    return dict.metaFmt(weekday, dayOfYear, isLeap, offsetStr === 'Z' ? '+00:00' : offsetStr);
  }

  function zonedWallTimeToDate(year, month, day, hour, minute, second, ms, timeZone) {
    const guessUtc = Date.UTC(year, month - 1, day, hour, minute, second, ms);
    const offset1 = getTimezoneOffsetMinutes(new Date(guessUtc), timeZone);
    let corrected = guessUtc - offset1 * 60000;
    const offset2 = getTimezoneOffsetMinutes(new Date(corrected), timeZone);
    if (offset2 !== offset1) {
      corrected = guessUtc - offset2 * 60000;
    }
    return new Date(corrected);
  }

  function parseTimestampInput(raw, unitMode) {
    const dict = t();
    const trimmed = raw.trim();
    if (!trimmed) return { empty: true };
    if (!/^[+-]?\d+(\.\d+)?$/.test(trimmed)) {
      return { error: dict.tsErrNumber };
    }

    const num = Number(trimmed);
    if (!Number.isFinite(num)) {
      return { error: dict.tsErrRange };
    }

    const absIntDigits = Math.floor(Math.abs(num)).toString().length;
    let detected = unitMode;
    if (unitMode === 'auto') {
      detected = absIntDigits >= 12 ? 'ms' : 's';
    }

    const ms = detected === 's' ? Math.round(num * 1000) : Math.round(num);
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) {
      return { error: dict.tsErrDateRange };
    }

    return {
      ms,
      date,
      detected,
      unitLabel: detected === 'ms' ? dict.unitMs : dict.unitSec
    };
  }

  function parseDateString(raw, timeZone) {
    const dict = t();
    const trimmed = raw.trim();
    if (!trimmed) return { empty: true };

    const hasExplicitTz = /(Z|[+-]\d{2}:?\d{2}|GMT|UTC)$/i.test(trimmed);
    if (hasExplicitTz) {
      const d = new Date(trimmed);
      if (!Number.isNaN(d.getTime())) return { date: d };
    }

    const m = trimmed.match(
      /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T\s]+(\d{1,2}):(\d{1,2})(?::(\d{1,2})(?:\.(\d{1,3}))?)?)?$/
    );
    if (m) {
      const year = Number(m[1]);
      const month = Number(m[2]);
      const day = Number(m[3]);
      const hour = m[4] !== undefined ? Number(m[4]) : 0;
      const minute = m[5] !== undefined ? Number(m[5]) : 0;
      const second = m[6] !== undefined ? Number(m[6]) : 0;
      const ms = m[7] !== undefined ? Number(m[7].padEnd(3, '0')) : 0;

      if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59 || second > 59) {
        return { error: dict.dtErrFieldRange };
      }

      const d = zonedWallTimeToDate(year, month, day, hour, minute, second, ms, timeZone);
      if (Number.isNaN(d.getTime())) return { error: dict.dtErrParse };
      return { date: d };
    }

    const fallback = new Date(trimmed);
    if (!Number.isNaN(fallback.getTime())) {
      return { date: fallback };
    }

    return { error: dict.dtErrFormat };
  }

  function updateLiveClock() {
    const now = new Date();
    const ms = now.getTime();
    const sec = Math.floor(ms / 1000);
    liveSecEl.textContent = String(sec);
    liveMsEl.textContent = String(ms);
    liveLocalEl.textContent = `${formatDateInTimezone(now, LOCAL_TZ, false)} (${LOCAL_TZ})`;
    liveIsoEl.textContent = now.toISOString();
  }

  function startLiveClock() {
    clearInterval(liveTimer);
    updateLiveClock();
    liveTimer = setInterval(updateLiveClock, 100);
  }

  function toggleLiveClock() {
    liveRunning = !liveRunning;
    if (liveRunning) {
      startLiveClock();
    } else {
      clearInterval(liveTimer);
    }
    syncLiveStatusText();
  }

  function renderTsConversion() {
    const dict = t();
    const parsed = parseTimestampInput(tsInput.value, tsUnitSelect.value);
    const tz = resolveTz(tsTimezoneSelect.value);

    if (parsed.empty) {
      tsDetectedUnitEl.textContent = dict.unitAuto;
      tsStatusEl.className = 'validation-hint hint-idle';
      tsStatusTextEl.textContent = dict.tsIdle;
      resTsFormatted.textContent = '--';
      resTsIso.textContent = '--';
      resTsUtc.textContent = '--';
      resTsRelative.textContent = '--';
      resTsMeta.textContent = '--';
      return;
    }

    if (parsed.error) {
      tsDetectedUnitEl.textContent = dict.tsErrFormat;
      tsStatusEl.className = 'validation-hint hint-error';
      tsStatusTextEl.textContent = parsed.error;
      resTsFormatted.textContent = '--';
      resTsIso.textContent = '--';
      resTsUtc.textContent = '--';
      resTsRelative.textContent = '--';
      resTsMeta.textContent = '--';
      return;
    }

    const { date, ms, unitLabel } = parsed;
    tsDetectedUnitEl.textContent = tsUnitSelect.value === 'auto' ? dict.tsAutoPrefix(unitLabel) : unitLabel;
    tsStatusEl.className = 'validation-hint hint-ok';
    tsStatusTextEl.textContent = dict.tsOk(unitLabel, tz);

    resTsFormatted.textContent = formatDateInTimezone(date, tz, true);
    resTsIso.textContent = formatIsoInTimezone(date, tz);
    resTsUtc.textContent = `${formatDateInTimezone(date, 'UTC', true)} UTC`;
    resTsRelative.textContent = formatRelativeTime(ms);
    resTsMeta.textContent = getDateMetaInTimezone(date, tz);
  }

  function setDtResults(date, statusMsg) {
    const dict = t();
    if (!date) {
      dtStatusEl.className = 'validation-hint hint-idle';
      dtStatusTextEl.textContent = statusMsg || dict.dtIdle;
      resDtSec.textContent = '--';
      resDtMs.textContent = '--';
      resDtIso.textContent = '--';
      resDtRelative.textContent = '--';
      return;
    }

    const ms = date.getTime();
    const sec = Math.floor(ms / 1000);
    dtStatusEl.className = 'validation-hint hint-ok';
    dtStatusTextEl.textContent = statusMsg;
    resDtSec.textContent = String(sec);
    resDtMs.textContent = String(ms);
    resDtIso.textContent = date.toISOString();
    resDtRelative.textContent = formatRelativeTime(ms);
  }

  function syncPickerFromDate(date, tz) {
    const p = getPartsInTimezone(date, tz);
    dtPicker.value = `${String(p.year).padStart(4, '0')}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}`;
    dtMsInput.value = String(p.ms);
    dtText.value = formatDateInTimezone(date, tz, false);
  }

  function renderDtFromPicker() {
    const dict = t();
    dtStatusMode = 'picker';
    const val = dtPicker.value;
    if (!val) {
      setDtResults(null);
      return;
    }
    const tz = resolveTz(dtTimezoneSelect.value);
    const m = val.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/);
    if (!m) {
      dtStatusEl.className = 'validation-hint hint-error';
      dtStatusTextEl.textContent = dict.dtErrPicker;
      return;
    }
    const ms = Math.max(0, Math.min(999, Number(dtMsInput.value) || 0));
    const date = zonedWallTimeToDate(
      Number(m[1]),
      Number(m[2]),
      Number(m[3]),
      Number(m[4]),
      Number(m[5]),
      Number(m[6] || 0),
      ms,
      tz
    );
    dtText.value = formatDateInTimezone(date, tz, ms > 0);
    setDtResults(date, dict.dtOkPicker(tz));
  }

  function renderDtFromText() {
    const dict = t();
    dtStatusMode = 'text';
    const tz = resolveTz(dtTimezoneSelect.value);
    const parsed = parseDateString(dtText.value, tz);
    if (parsed.empty) {
      dtPicker.value = '';
      dtMsInput.value = '0';
      setDtResults(null);
      return;
    }
    if (parsed.error) {
      dtStatusEl.className = 'validation-hint hint-error';
      dtStatusTextEl.textContent = parsed.error;
      resDtSec.textContent = '--';
      resDtMs.textContent = '--';
      resDtIso.textContent = '--';
      resDtRelative.textContent = '--';
      return;
    }
    const p = getPartsInTimezone(parsed.date, tz);
    dtPicker.value = `${String(p.year).padStart(4, '0')}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}`;
    dtMsInput.value = String(p.ms);
    setDtResults(parsed.date, dict.dtOkText(tz));
  }

  function getPresetDate(preset, tz) {
    const now = new Date();
    switch (preset) {
      case 'now':
        return now;
      case 'today': {
        const p = getPartsInTimezone(now, tz);
        return zonedWallTimeToDate(p.year, p.month, p.day, 0, 0, 0, 0, tz);
      }
      case '+1h':
        return new Date(now.getTime() + 3600 * 1000);
      case '+1d':
        return new Date(now.getTime() + 86400 * 1000);
      case '+7d':
        return new Date(now.getTime() + 7 * 86400 * 1000);
      default:
        return now;
    }
  }

  function renderBatch() {
    const dict = t();
    const rawLines = batchInput.value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const tz = resolveTz(batchTimezoneSelect.value);
    batchCount.textContent = dict.batchCount(rawLines.length);

    if (rawLines.length === 0) {
      batchOutput.innerHTML = `<span class="batch-placeholder">${escapeHtml(dict.batchPlaceholder)}</span>`;
      latestBatchText = '';
      btnBatchCopy.disabled = true;
      return;
    }

    const plainLines = [];
    const htmlLines = [];

    rawLines.forEach((line) => {
      if (/^[+-]?\d+(\.\d+)?$/.test(line)) {
        const p = parseTimestampInput(line, 'auto');
        if (p.date) {
          const formatted = formatDateInTimezone(p.date, tz, true);
          const text = `${line}  =>  ${formatted} (${p.unitLabel})`;
          plainLines.push(text);
          htmlLines.push(escapeHtml(text));
        } else {
          const text = `${line}  =>  ${dict.batchErrPrefix} ${p.error}`;
          plainLines.push(text);
          htmlLines.push(`<span class="batch-line-err">${escapeHtml(text)}</span>`);
        }
      } else {
        const p = parseDateString(line, tz);
        if (p.date) {
          const ms = p.date.getTime();
          const sec = Math.floor(ms / 1000);
          const text = `${line}  =>  ${sec} (s) | ${ms} (ms)`;
          plainLines.push(text);
          htmlLines.push(escapeHtml(text));
        } else {
          const text = `${line}  =>  ${dict.batchErrPrefix} ${p.error}`;
          plainLines.push(text);
          htmlLines.push(`<span class="batch-line-err">${escapeHtml(text)}</span>`);
        }
      }
    });

    latestBatchText = plainLines.join('\n');
    batchOutput.innerHTML = htmlLines.join('\n');
    btnBatchCopy.disabled = false;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function bindEvents() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang, true);
      });
    });

    btnToggleLive.addEventListener('click', toggleLiveClock);

    btnUseNow.addEventListener('click', () => {
      const nowSec = Math.floor(Date.now() / 1000);
      tsInput.value = String(nowSec);
      renderTsConversion();
      showToast(t().toastFilledNow);
    });

    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.copyTarget);
        if (target) copyText(target.textContent.trim());
      });
    });

    tsInput.addEventListener('input', renderTsConversion);
    tsUnitSelect.addEventListener('change', renderTsConversion);
    tsTimezoneSelect.addEventListener('change', renderTsConversion);

    document.getElementById('btn-ts-paste').addEventListener('click', async () => {
      try {
        const txt = await navigator.clipboard.readText();
        tsInput.value = txt.trim();
        renderTsConversion();
      } catch {
        showToast(t().toastPasteFail);
      }
    });

    document.getElementById('btn-ts-clear').addEventListener('click', () => {
      tsInput.value = '';
      renderTsConversion();
    });

    document.querySelectorAll('[data-ts-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tz = resolveTz(tsTimezoneSelect.value);
        const d = getPresetDate(btn.dataset.tsPreset, tz);
        const unit = tsUnitSelect.value;
        tsInput.value = unit === 'ms' ? String(d.getTime()) : String(Math.floor(d.getTime() / 1000));
        renderTsConversion();
      });
    });

    dtPicker.addEventListener('input', renderDtFromPicker);
    dtMsInput.addEventListener('input', renderDtFromPicker);
    dtText.addEventListener('input', renderDtFromText);
    dtTimezoneSelect.addEventListener('change', () => {
      if (dtPicker.value) {
        renderDtFromPicker();
      } else if (dtText.value.trim()) {
        renderDtFromText();
      }
    });

    document.getElementById('btn-dt-clear').addEventListener('click', () => {
      dtStatusMode = 'idle';
      dtPicker.value = '';
      dtMsInput.value = '0';
      dtText.value = '';
      setDtResults(null);
    });

    document.querySelectorAll('[data-dt-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dtStatusMode = 'preset';
        const tz = resolveTz(dtTimezoneSelect.value);
        const d = getPresetDate(btn.dataset.dtPreset, tz);
        syncPickerFromDate(d, tz);
        setDtResults(d, t().dtOkPreset(tz));
      });
    });

    batchInput.addEventListener('input', renderBatch);
    batchTimezoneSelect.addEventListener('change', renderBatch);

    document.getElementById('btn-batch-sample').addEventListener('click', () => {
      const nowSec = Math.floor(Date.now() / 1000);
      batchInput.value = [
        String(nowSec),
        String(nowSec * 1000 + 500),
        '1700000000',
        '2026-01-01 00:00:00',
        '2026-10-01 08:00:00'
      ].join('\n');
      renderBatch();
    });

    document.getElementById('btn-batch-clear').addEventListener('click', () => {
      batchInput.value = '';
      renderBatch();
    });

    btnBatchCopy.addEventListener('click', () => {
      copyText(latestBatchText, t().toastBatchCopied);
    });
  }

  function init() {
    populateTimezoneSelects();
    startLiveClock();
    bindEvents();

    const now = new Date();
    tsInput.value = String(Math.floor(now.getTime() / 1000));
    syncPickerFromDate(now, resolveTz(dtTimezoneSelect.value));
    dtStatusMode = 'init';

    applyLanguage(currentLang, false);
  }

  init();
})();
