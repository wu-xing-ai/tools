(() => {
  'use strict';

  const NIL_UUID = '00000000-0000-0000-0000-000000000000';
  const MAX_UUID = 'ffffffff-ffff-ffff-ffff-ffffffffffff';
  const LANG_STORAGE_KEY = 'uuid-generator:lang';

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'UUID 生成 · 在线生成与解析工具',
      metaDesc: '简洁现代的 UUID 在线生成与校验解析工具，支持 UUID v4、时间有序 UUID v7、Nil UUID，支持批量生成、大小写与连字符切换、JSON 数组格式、一键复制与 .txt 下载。',
      brandTitle: 'UUID 生成',
      brandBadge: '本地安全随机',
      navAria: '站点导航',
      langAria: '语言切换',
      devLink: '开发人员',
      devTitle: '访问开发人员主页',
      controlsAria: '生成参数与校验解析',
      configTitle: '生成配置',
      btnReset: '重置默认',
      versionLabel: 'UUID 版本',
      verV4Sub: '安全随机',
      verV7Sub: '时间有序',
      verNilSub: '全零占位',
      countLabel: '批量生成数量 (1–100)',
      countAria: '生成数量',
      countUnit: '条',
      countPresetsAria: '快捷数量',
      optUpperTitle: '大写字母',
      optUpperSub: 'A-F 大写输出',
      optHyphenTitle: '保留连字符 (-)',
      optHyphenSub: '8-4-4-4-12 格式',
      formatLabel: '输出格式',
      fmtPlain: '纯文本（每行一条）',
      fmtDouble: '双引号包裹（"uuid"）',
      fmtSingle: '单引号包裹（\'uuid\'）',
      fmtJson: 'JSON 数组（["uuid", ...]）',
      btnGenerate: '重新生成 UUID',
      parseTitle: 'UUID 校验与解析',
      btnParseFirst: '填入当前首条',
      btnPaste: '粘贴',
      btnClear: '清空',
      parsePlaceholder: '输入或粘贴 UUID（支持有无连字符、{...}、urn:uuid:...）',
      parseResultAria: 'UUID 解析结果',
      parseCanonicalLabel: '标准格式',
      parseVersionLabel: '版本 (Version)',
      parseVariantLabel: '变体 (Variant)',
      parseTimestampLabel: '内嵌时间戳',
      outputAria: '生成结果与导出',
      outputTitle: '生成结果',
      btnCopyAll: '复制全部',
      btnDownload: '下载 .txt',
      uuidListAria: '生成的 UUID 列表',
      uuidCodeAria: '格式化输出预览',
      footerNote: '所有 UUID 均通过浏览器本地 Web Crypto API 生成，不上传任何数据。',
      // Dynamic strings
      versionMeta: {
        v4: {
          badge: 'v4 · 随机',
          desc: '使用浏览器 Web Crypto API 生成 122 位密码学安全随机数，通用首选。'
        },
        v7: {
          badge: 'v7 · 时间有序',
          desc: '符合 RFC 9562 标准，前 48 位为 Unix 毫秒时间戳，单调递增，适合数据库主键。'
        },
        nil: {
          badge: 'Nil · 全零',
          desc: '全零占位 UUID（00000000-0000-0000-0000-000000000000），常用于默认值或测试。'
        }
      },
      outputMeta: (count, ver) => `共 ${count} 条 · ${ver}`,
      btnCopy: '复制',
      copyItemTitle: '点击复制此 UUID',
      toastCopied: '已复制到剪贴板',
      toastCopyFail: '复制失败，请手动复制',
      toastCopiedItem: (idx) => `已复制第 ${idx} 条 UUID`,
      toastCopiedAll: (count) => `已复制全部 ${count} 条 UUID`,
      toastRegenerated: (count) => `已重新生成 ${count} 条 UUID`,
      toastReset: '已重置为默认参数',
      toastDownloaded: '已下载 .txt 文件',
      toastPasteFail: '无法读取剪贴板，请直接按 Ctrl+V 粘贴',
      parseIdle: '输入 UUID 后将自动校验格式、版本与内嵌时间戳',
      parseErrInvalid: '不是合法的 UUID（需为 32 位十六进制字符或标准 8-4-4-4-12 格式）',
      parseValid: (ver) => `有效 UUID（${ver}）`,
      parseNilVer: 'Nil UUID (全零特殊值)',
      parseNilVar: 'Nil (RFC 4122 / RFC 9562)',
      parseMaxVer: 'Max UUID (全 F 特殊值)',
      parseMaxVar: 'Max (RFC 9562)',
      parseNoTs: '无内嵌时间戳',
      parseNoTsVer: '该版本不包含内嵌时间戳',
      variantUnknown: '未知变体',
      variantNcs: 'NCS 兼容保留 (0xxx)',
      variantRfc: 'RFC 4122 / RFC 9562 标准 (10xx)',
      variantMs: 'Microsoft GUID 保留 (110x)',
      variantFuture: '未来保留 (111x)',
      versionNames: {
        1: 'UUID v1 (基于时间与节点)',
        2: 'UUID v2 (DCE 安全)',
        3: 'UUID v3 (MD5 命名空间哈希)',
        4: 'UUID v4 (随机数)',
        5: 'UUID v5 (SHA-1 命名空间哈希)',
        6: 'UUID v6 (重排时间有序)',
        7: 'UUID v7 (Unix 毫秒时间有序)',
        8: 'UUID v8 (自定义格式)'
      },
      versionNonStd: (v) => `非标准版本 (${v})`
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'UUID Generator · Online UUID v4 / v7 & Parser',
      metaDesc: 'Clean, modern online UUID generator and parser supporting UUID v4, time-ordered UUID v7, Nil UUID, batch generation, case/hyphen toggles, JSON array format, copy, and .txt download.',
      brandTitle: 'UUID Generator',
      brandBadge: 'Local Crypto',
      navAria: 'Site navigation',
      langAria: 'Language switcher',
      devLink: 'Developer',
      devTitle: 'Visit Developer Homepage',
      controlsAria: 'Generator options and validator',
      configTitle: 'Generator Options',
      btnReset: 'Reset',
      versionLabel: 'UUID Version',
      verV4Sub: 'Random',
      verV7Sub: 'Time-ordered',
      verNilSub: 'All zeros',
      countLabel: 'Batch Count (1–100)',
      countAria: 'Count',
      countUnit: 'items',
      countPresetsAria: 'Quick count presets',
      optUpperTitle: 'Uppercase',
      optUpperSub: 'Output A-F uppercase',
      optHyphenTitle: 'Hyphens (-)',
      optHyphenSub: '8-4-4-4-12 format',
      formatLabel: 'Output Format',
      fmtPlain: 'Plain text (one per line)',
      fmtDouble: 'Double-quoted ("uuid")',
      fmtSingle: 'Single-quoted (\'uuid\')',
      fmtJson: 'JSON array (["uuid", ...])',
      btnGenerate: 'Regenerate UUIDs',
      parseTitle: 'UUID Validator & Parser',
      btnParseFirst: 'Use 1st',
      btnPaste: 'Paste',
      btnClear: 'Clear',
      parsePlaceholder: 'Enter or paste a UUID (with/without hyphens, {...}, urn:uuid:...)',
      parseResultAria: 'UUID parse result',
      parseCanonicalLabel: 'Canonical',
      parseVersionLabel: 'Version',
      parseVariantLabel: 'Variant',
      parseTimestampLabel: 'Embedded Timestamp',
      outputAria: 'Generated output and export',
      outputTitle: 'Generated Output',
      btnCopyAll: 'Copy All',
      btnDownload: 'Download .txt',
      uuidListAria: 'Generated UUID list',
      uuidCodeAria: 'Formatted output preview',
      footerNote: 'All UUIDs are generated locally via the browser Web Crypto API. No data is uploaded.',
      // Dynamic strings
      versionMeta: {
        v4: {
          badge: 'v4 · Random',
          desc: 'Generates 122 cryptographically secure random bits via Web Crypto API. Best general-purpose choice.'
        },
        v7: {
          badge: 'v7 · Time-ordered',
          desc: 'RFC 9562 time-ordered UUID with a 48-bit Unix ms timestamp prefix. Monotonically sortable for DB keys.'
        },
        nil: {
          badge: 'Nil · All Zeros',
          desc: 'All-zero placeholder UUID (00000000-0000-0000-0000-000000000000) for defaults or testing.'
        }
      },
      outputMeta: (count, ver) => `${count} ${count === 1 ? 'item' : 'items'} · ${ver}`,
      btnCopy: 'Copy',
      copyItemTitle: 'Click to copy this UUID',
      toastCopied: 'Copied to clipboard',
      toastCopyFail: 'Copy failed, please copy manually',
      toastCopiedItem: (idx) => `Copied UUID #${idx}`,
      toastCopiedAll: (count) => `Copied all ${count} UUIDs`,
      toastRegenerated: (count) => `Generated ${count} new ${count === 1 ? 'UUID' : 'UUIDs'}`,
      toastReset: 'Reset to default options',
      toastDownloaded: 'Downloaded .txt file',
      toastPasteFail: 'Clipboard access denied, press Ctrl+V to paste',
      parseIdle: 'Enter a UUID to validate its format, version, and embedded timestamp',
      parseErrInvalid: 'Invalid UUID (must be 32 hex characters or standard 8-4-4-4-12 format)',
      parseValid: (ver) => `Valid UUID (${ver})`,
      parseNilVer: 'Nil UUID (All-zero special value)',
      parseNilVar: 'Nil (RFC 4122 / RFC 9562)',
      parseMaxVer: 'Max UUID (All-F special value)',
      parseMaxVar: 'Max (RFC 9562)',
      parseNoTs: 'No embedded timestamp',
      parseNoTsVer: 'This version does not contain an embedded timestamp',
      variantUnknown: 'Unknown variant',
      variantNcs: 'NCS Backward Compatibility (0xxx)',
      variantRfc: 'RFC 4122 / RFC 9562 Standard (10xx)',
      variantMs: 'Microsoft GUID Reserved (110x)',
      variantFuture: 'Reserved for Future (111x)',
      versionNames: {
        1: 'UUID v1 (Time & Node)',
        2: 'UUID v2 (DCE Security)',
        3: 'UUID v3 (MD5 Namespace Hash)',
        4: 'UUID v4 (Random)',
        5: 'UUID v5 (SHA-1 Namespace Hash)',
        6: 'UUID v6 (Reordered Time-ordered)',
        7: 'UUID v7 (Unix ms Time-ordered)',
        8: 'UUID v8 (Custom)'
      },
      versionNonStd: (v) => `Non-standard version (${v})`
    }
  };

  let currentLang = detectInitialLang();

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

  const state = {
    version: 'v4',
    count: 5,
    uppercase: false,
    hyphens: true,
    format: 'plain',
    rawUuids: []
  };

  let lastV7Ms = 0;
  let lastV7Seq = 0;
  let toastTimer = null;

  // DOM references
  const valVersionEl = document.getElementById('val-version');
  const versionDescEl = document.getElementById('version-desc');
  const optCountRange = document.getElementById('opt-count');
  const optCountNum = document.getElementById('opt-count-num');
  const optUppercase = document.getElementById('opt-uppercase');
  const optHyphens = document.getElementById('opt-hyphens');
  const optFormat = document.getElementById('opt-format');
  const btnGenerate = document.getElementById('btn-generate');
  const btnResetOptions = document.getElementById('btn-reset-options');
  const btnCopyAll = document.getElementById('btn-copy-all');
  const btnDownloadTxt = document.getElementById('btn-download-txt');
  const outputMetaEl = document.getElementById('output-meta');
  const uuidListView = document.getElementById('uuid-list-view');
  const uuidCodeView = document.getElementById('uuid-code-view');

  const parseInput = document.getElementById('parse-input');
  const parseStatusEl = document.getElementById('parse-status');
  const parseStatusTextEl = document.getElementById('parse-status-text');
  const parseCanonicalEl = document.getElementById('parse-canonical');
  const parseVersionEl = document.getElementById('parse-version');
  const parseVariantEl = document.getElementById('parse-variant');
  const parseTimestampEl = document.getElementById('parse-timestamp');
  const toastEl = document.getElementById('toast');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2000);
  }

  async function copyText(text, label) {
    if (!text) return;
    const dict = t();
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

    // Re-render current state in the new language without wiping generated UUIDs or parser input
    syncVersionUI(state.version);
    renderOutput();
    renderParseResult();
  }

  function bytesToUuid(bytes) {
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
  }

  function generateUuidV4() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    return bytesToUuid(bytes);
  }

  function generateUuidV7() {
    let nowMs = Date.now();
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);

    if (nowMs > lastV7Ms) {
      lastV7Ms = nowMs;
      lastV7Seq = ((bytes[6] & 0x0f) << 8) | bytes[7];
    } else {
      lastV7Seq = (lastV7Seq + 1) & 0x0fff;
      if (lastV7Seq === 0) {
        lastV7Ms += 1;
      }
      nowMs = lastV7Ms;
    }

    bytes[0] = Math.floor(nowMs / 0x10000000000) & 0xff;
    bytes[1] = Math.floor(nowMs / 0x100000000) & 0xff;
    bytes[2] = (nowMs >>> 24) & 0xff;
    bytes[3] = (nowMs >>> 16) & 0xff;
    bytes[4] = (nowMs >>> 8) & 0xff;
    bytes[5] = nowMs & 0xff;

    bytes[6] = 0x70 | ((lastV7Seq >>> 8) & 0x0f);
    bytes[7] = lastV7Seq & 0xff;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    return bytesToUuid(bytes);
  }

  function generateOne(version) {
    if (version === 'v7') return generateUuidV7();
    if (version === 'nil') return NIL_UUID;
    return generateUuidV4();
  }

  function formatSingleUuid(uuid) {
    let out = state.hyphens ? uuid : uuid.replace(/-/g, '');
    if (state.uppercase) out = out.toUpperCase();
    return out;
  }

  function getFormattedList() {
    return state.rawUuids.map(formatSingleUuid);
  }

  function getFormattedExportText() {
    const items = getFormattedList();
    switch (state.format) {
      case 'double-quote':
        return items.map((u) => `"${u}"`).join('\n');
      case 'single-quote':
        return items.map((u) => `'${u}'`).join('\n');
      case 'json':
        return JSON.stringify(items, null, 2);
      default:
        return items.join('\n');
    }
  }

  function regenerate() {
    const list = [];
    for (let i = 0; i < state.count; i += 1) {
      list.push(generateOne(state.version));
    }
    state.rawUuids = list;
    renderOutput();
  }

  function renderOutput() {
    const dict = t();
    const items = getFormattedList();
    const versionLabel = state.version === 'nil' ? 'Nil UUID' : `UUID ${state.version}`;
    outputMetaEl.textContent = dict.outputMeta(items.length, versionLabel);

    if (state.format === 'plain') {
      uuidCodeView.classList.add('hidden');
      uuidListView.classList.remove('hidden');
      uuidListView.innerHTML = '';

      const frag = document.createDocumentFragment();
      items.forEach((uuid, idx) => {
        const row = document.createElement('div');
        row.className = 'uuid-item';
        row.setAttribute('role', 'listitem');

        const left = document.createElement('div');
        left.className = 'uuid-item-left';

        const num = document.createElement('span');
        num.className = 'uuid-index';
        num.textContent = String(idx + 1).padStart(2, '0');

        const code = document.createElement('code');
        code.className = 'uuid-value mono';
        code.textContent = uuid;
        code.title = dict.copyItemTitle;
        code.addEventListener('click', () => copyText(uuid, t().toastCopiedItem(idx + 1)));

        left.appendChild(num);
        left.appendChild(code);

        const actions = document.createElement('div');
        actions.className = 'uuid-item-actions';

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'copy-chip';
        copyBtn.textContent = dict.btnCopy;
        copyBtn.addEventListener('click', () => copyText(uuid, t().toastCopiedItem(idx + 1)));

        actions.appendChild(copyBtn);
        row.appendChild(left);
        row.appendChild(actions);
        frag.appendChild(row);
      });
      uuidListView.appendChild(frag);
    } else {
      uuidListView.classList.add('hidden');
      uuidCodeView.classList.remove('hidden');
      uuidCodeView.textContent = getFormattedExportText();
    }
  }

  function downloadTxt() {
    const content = getFormattedExportText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uuids-${state.version}-${state.count}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(t().toastDownloaded);
  }

  function parseUuidString(raw) {
    const dict = t();
    const trimmed = raw.trim();
    if (!trimmed) return { empty: true };

    let cleaned = trimmed;
    if (/^urn:uuid:/i.test(cleaned)) {
      cleaned = cleaned.slice(9);
    }
    if (cleaned.startsWith('{') && cleaned.endsWith('}')) {
      cleaned = cleaned.slice(1, -1);
    }

    let hex = '';
    if (/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(cleaned)) {
      hex = cleaned.replace(/-/g, '').toLowerCase();
    } else if (/^[0-9a-fA-F]{32}$/.test(cleaned)) {
      hex = cleaned.toLowerCase();
    } else {
      return { error: dict.parseErrInvalid };
    }

    const canonical = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;

    if (canonical === NIL_UUID) {
      return {
        canonical,
        versionLabel: dict.parseNilVer,
        variantLabel: dict.parseNilVar,
        timestampText: dict.parseNoTs
      };
    }

    if (canonical === MAX_UUID) {
      return {
        canonical,
        versionLabel: dict.parseMaxVer,
        variantLabel: dict.parseMaxVar,
        timestampText: dict.parseNoTs
      };
    }

    const versionNibble = parseInt(hex[12], 16);
    const variantNibble = parseInt(hex[16], 16);

    let variantLabel = dict.variantUnknown;
    if ((variantNibble & 0x8) === 0) {
      variantLabel = dict.variantNcs;
    } else if ((variantNibble & 0xc) === 0x8) {
      variantLabel = dict.variantRfc;
    } else if ((variantNibble & 0xe) === 0xc) {
      variantLabel = dict.variantMs;
    } else {
      variantLabel = dict.variantFuture;
    }

    const versionLabel = dict.versionNames[versionNibble] || dict.versionNonStd(versionNibble);
    let timestampText = dict.parseNoTsVer;

    if (versionNibble === 7 && (variantNibble & 0xc) === 0x8) {
      const ms = parseInt(hex.slice(0, 12), 16);
      const d = new Date(ms);
      if (!Number.isNaN(d.getTime())) {
        timestampText = `${formatLocalDateTime(d)} · ${d.toISOString()} (${ms} ms)`;
      }
    } else if (versionNibble === 1 && (variantNibble & 0xc) === 0x8) {
      const timeLow = hex.slice(0, 8);
      const timeMid = hex.slice(8, 12);
      const timeHi = hex.slice(13, 16);
      const gregorian100ns = BigInt(`0x${timeHi}${timeMid}${timeLow}`);
      const EPOCH_DIFF_100NS = 122192928000000000n;
      const unixMs = Number((gregorian100ns - EPOCH_DIFF_100NS) / 10000n);
      const d = new Date(unixMs);
      if (!Number.isNaN(d.getTime())) {
        timestampText = `${formatLocalDateTime(d)} · ${d.toISOString()} (${unixMs} ms)`;
      }
    }

    return {
      canonical,
      versionLabel,
      variantLabel,
      timestampText
    };
  }

  function formatLocalDateTime(date) {
    const pad = (n, l = 2) => String(n).padStart(l, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`;
  }

  function renderParseResult() {
    const dict = t();
    const res = parseUuidString(parseInput.value);
    if (res.empty) {
      parseStatusEl.className = 'validation-hint hint-idle';
      parseStatusTextEl.textContent = dict.parseIdle;
      parseCanonicalEl.textContent = '--';
      parseVersionEl.textContent = '--';
      parseVariantEl.textContent = '--';
      parseTimestampEl.textContent = '--';
      return;
    }

    if (res.error) {
      parseStatusEl.className = 'validation-hint hint-error';
      parseStatusTextEl.textContent = res.error;
      parseCanonicalEl.textContent = '--';
      parseVersionEl.textContent = '--';
      parseVariantEl.textContent = '--';
      parseTimestampEl.textContent = '--';
      return;
    }

    parseStatusEl.className = 'validation-hint hint-ok';
    parseStatusTextEl.textContent = dict.parseValid(res.versionLabel);
    parseCanonicalEl.textContent = res.canonical;
    parseVersionEl.textContent = res.versionLabel;
    parseVariantEl.textContent = res.variantLabel;
    parseTimestampEl.textContent = res.timestampText;
  }

  function syncCountUI(val) {
    const clamped = Math.max(1, Math.min(100, Math.trunc(Number(val) || 1)));
    state.count = clamped;
    optCountRange.value = String(clamped);
    optCountNum.value = String(clamped);
    document.querySelectorAll('[data-count]').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === clamped);
    });
  }

  function syncVersionUI(version) {
    state.version = version;
    const meta = t().versionMeta[version] || t().versionMeta.v4;
    valVersionEl.textContent = meta.badge;
    versionDescEl.textContent = meta.desc;
    document.querySelectorAll('[data-version]').forEach((btn) => {
      const isActive = btn.dataset.version === version;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-checked', String(isActive));
    });
  }

  function bindEvents() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang, true);
      });
    });

    document.querySelectorAll('[data-version]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncVersionUI(btn.dataset.version);
        regenerate();
      });
    });

    optCountRange.addEventListener('input', () => {
      syncCountUI(optCountRange.value);
      regenerate();
    });

    optCountNum.addEventListener('input', () => {
      const val = Number(optCountNum.value);
      if (val >= 1 && val <= 100) {
        syncCountUI(val);
        regenerate();
      }
    });

    optCountNum.addEventListener('blur', () => {
      syncCountUI(optCountNum.value);
      regenerate();
    });

    document.querySelectorAll('[data-count]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncCountUI(Number(btn.dataset.count));
        regenerate();
      });
    });

    optUppercase.addEventListener('change', () => {
      state.uppercase = optUppercase.checked;
      renderOutput();
    });

    optHyphens.addEventListener('change', () => {
      state.hyphens = optHyphens.checked;
      renderOutput();
    });

    optFormat.addEventListener('change', () => {
      state.format = optFormat.value;
      renderOutput();
    });

    btnGenerate.addEventListener('click', () => {
      regenerate();
      showToast(t().toastRegenerated(state.count));
    });

    btnResetOptions.addEventListener('click', () => {
      syncVersionUI('v4');
      syncCountUI(5);
      state.uppercase = false;
      state.hyphens = true;
      state.format = 'plain';
      optUppercase.checked = false;
      optHyphens.checked = true;
      optFormat.value = 'plain';
      regenerate();
      showToast(t().toastReset);
    });

    btnCopyAll.addEventListener('click', () => {
      copyText(getFormattedExportText(), t().toastCopiedAll(state.rawUuids.length));
    });

    btnDownloadTxt.addEventListener('click', downloadTxt);

    parseInput.addEventListener('input', renderParseResult);

    document.getElementById('btn-parse-first').addEventListener('click', () => {
      if (state.rawUuids.length > 0) {
        parseInput.value = formatSingleUuid(state.rawUuids[0]);
        renderParseResult();
      }
    });

    document.getElementById('btn-parse-paste').addEventListener('click', async () => {
      try {
        const txt = await navigator.clipboard.readText();
        parseInput.value = txt.trim();
        renderParseResult();
      } catch {
        showToast(t().toastPasteFail);
      }
    });

    document.getElementById('btn-parse-clear').addEventListener('click', () => {
      parseInput.value = '';
      renderParseResult();
    });
  }

  function init() {
    bindEvents();
    syncVersionUI('v4');
    syncCountUI(5);
    regenerate();
    if (state.rawUuids.length > 0) {
      parseInput.value = state.rawUuids[0];
    }
    applyLanguage(currentLang, false);
  }

  init();
})();
