(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'preferred_lang';

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: '在线工具箱 · 9 款纯前端效率工具合集',
      metaDesc: '聚合 9 款免费、注重隐私、纯前端本地运行的在线开发与效率工具，支持中英双语、即时搜索与分类筛选。',
      brandTitle: '在线工具箱',
      brandBadge: '9 款纯前端工具',
      navLabel: '站点导航',
      githubTitle: '查看 GitHub 源码仓库',
      devLabel: '开发人员',
      devTitle: '访问开发人员主页',
      heroPill: '免费 · 隐私优先 · 纯前端本地运行',
      heroTitle: '轻量、即开即用的开发者与效率工具箱',
      heroSubtitle: '收录 9 款精心打磨的纯浏览器工具，涵盖编码数据、生成转换、内容媒体与 SEO 配置。无需注册、不上传数据，离线同样可靠。',
      searchPlaceholder: '搜索工具名称、功能或关键词（如 JSON、QR、UUID、SEO）...',
      clearSearchAria: '清空搜索',
      categoryAria: '按分类筛选',
      langSyncHint: '点击工具卡片将自动沿用当前语言',
      emptyTitle: '没有找到匹配的工具',
      emptyDesc: '尝试更换关键词，或切换回“全部”分类查看所有 9 款工具。',
      btnResetFilters: '重置筛选',
      footerNote: '所有工具均为纯静态前端实现，数据仅在浏览器本地处理，不上传服务器。',
      footerGithub: 'GitHub 仓库',
      openCta: '打开工具',
      resultsCount: (shown, total) =>
        shown === total ? `共显示 ${total} 款工具` : `找到 ${shown} / ${total} 款匹配工具`,
      categories: {
        all: '全部',
        data: '编码数据',
        generators: '生成转换',
        media: '内容媒体',
        seo: 'SEO 工具',
      },
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Toolbox Hub · 9 Free Privacy-First Web Tools',
      metaDesc: 'A curated hub of 9 free, privacy-first, pure-frontend browser tools with ZH/EN bilingual support, instant search, and category filtering.',
      brandTitle: 'Toolbox Hub',
      brandBadge: '9 Pure-Frontend Tools',
      navLabel: 'Site Navigation',
      githubTitle: 'View GitHub Repository',
      devLabel: 'Developer',
      devTitle: 'Visit Developer Homepage',
      heroPill: 'Free · Privacy-First · 100% Local in Browser',
      heroTitle: 'Lightweight, Instant Developer & Utility Toolbox',
      heroSubtitle: '9 polished pure-frontend browser tools covering data encoding, generators, media & docs, and SEO. Zero sign-up, zero uploads, works offline.',
      searchPlaceholder: 'Search tools by name, feature, or keyword (e.g. JSON, QR, UUID, SEO)...',
      clearSearchAria: 'Clear search',
      categoryAria: 'Filter by category',
      langSyncHint: 'Opening a tool automatically carries your current language',
      emptyTitle: 'No Matching Tools Found',
      emptyDesc: 'Try a different keyword or switch back to "All" to browse all 9 tools.',
      btnResetFilters: 'Reset Filters',
      footerNote: 'All tools are pure static web apps running locally in your browser — no data is ever uploaded.',
      footerGithub: 'GitHub Repo',
      openCta: 'Open',
      resultsCount: (shown, total) =>
        shown === total ? `Showing all ${total} tools` : `Showing ${shown} of ${total} tools`,
      categories: {
        all: 'All',
        data: 'Data',
        generators: 'Generators',
        media: 'Media & Docs',
        seo: 'SEO',
      },
    },
  };

  const CATEGORY_ORDER = ['all', 'data', 'generators', 'media', 'seo'];

  const TOOLS = [
    {
      id: 'url-to-qr',
      category: 'generators',
      tone: 'blue',
      url: 'https://qr.wuxinw.dpdns.org',
      domain: 'qr.wuxinw.dpdns.org',
      title: { zh: '二维码生成', en: 'URL to QR Code' },
      desc: {
        zh: '将任意网址或文本实时生成高清二维码，支持尺寸、边距、配色、容错等级及 PNG/SVG 导出。',
        en: 'Generate high-res QR codes from any URL or text with custom size, colors, ECC, and PNG/SVG export.',
      },
      keywords: 'qr qrcode 二维码 网址 链接 png svg 扫码',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h1M20 14h1"/></svg>',
    },
    {
      id: 'json-formatter',
      category: 'data',
      tone: 'indigo',
      url: 'https://json.wuxinw.dpdns.org',
      domain: 'json.wuxinw.dpdns.org',
      title: { zh: 'JSON 格式化', en: 'JSON Formatter' },
      desc: {
        zh: '美化缩进、压缩、键名排序、字符串转义与反转义，提供行号错误校验及可折叠树形视图。',
        en: 'Beautify, minify, sort keys, escape/unescape JSON with line/column error validation and collapsible tree view.',
      },
      keywords: 'json format beautify minify tree validator 格式化 压缩 校验 树形 转义',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>',
    },
    {
      id: 'base64-tool',
      category: 'data',
      tone: 'cyan',
      url: 'https://base64.wuxinw.dpdns.org',
      domain: 'base64.wuxinw.dpdns.org',
      title: { zh: 'Base64 编解码', en: 'Base64 Encoder & Decoder' },
      desc: {
        zh: '完整 UTF-8 文本编解码与 URL-Safe 模式，支持文件/图片转 Data URI 及图片还原预览下载。',
        en: 'Full UTF-8 & URL-Safe text encoding/decoding, plus File/Image to Base64 Data URI and image preview/download.',
      },
      keywords: 'base64 encode decode utf8 url-safe data uri image 编解码 图片 文件',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
    },
    {
      id: 'timestamp-converter',
      category: 'data',
      tone: 'amber',
      url: 'https://timestamp.wuxinw.dpdns.org',
      domain: 'timestamp.wuxinw.dpdns.org',
      title: { zh: '时间戳转换', en: 'Timestamp Converter' },
      desc: {
        zh: '实时 Unix 秒/毫秒时间戳与日期双向互转，支持多时区、ISO 8601、相对时间及批量转换。',
        en: 'Convert Unix seconds/milliseconds and dates across timezones with live clock, ISO 8601, and batch mode.',
      },
      keywords: 'timestamp unix epoch date time timezone iso 8601 时间戳 日期 时区 批量',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    },
    {
      id: 'uuid-generator',
      category: 'generators',
      tone: 'purple',
      url: 'https://uuid.wuxinw.dpdns.org',
      domain: 'uuid.wuxinw.dpdns.org',
      title: { zh: 'UUID 生成', en: 'UUID Generator' },
      desc: {
        zh: '批量生成 UUID v4 / v7 与 Nil UUID，支持大小写、连字符与格式切换，内置校验解析器。',
        en: 'Batch generate UUID v4, time-ordered v7, and Nil UUIDs with case/hyphen formats and built-in validator.',
      },
      keywords: 'uuid guid v4 v7 nil generator validator parser 唯一标识 批量 生成 校验',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3 6 6 1-4.5 4.2 1.2 6.3L12 16.5 6.3 19.5l1.2-6.3L3 9l6-1 3-6z"/></svg>',
    },
    {
      id: 'markdown-editor',
      category: 'media',
      tone: 'slate',
      url: 'https://md.wuxinw.dpdns.org',
      domain: 'md.wuxinw.dpdns.org',
      title: { zh: 'Markdown 编辑器', en: 'Markdown Editor' },
      desc: {
        zh: '分屏实时渲染、同步滚动、快捷工具栏与 GFM 语法支持，本地自动保存并支持导出 .md / .html。',
        en: 'Split-pane live Markdown editor with GFM tables/tasks, scroll sync, auto-save, and .md/.html export.',
      },
      keywords: 'markdown md editor preview gfm html document 文档 编辑 预览 导出',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    },
    {
      id: 'image-compressor',
      category: 'media',
      tone: 'rose',
      url: 'https://img.wuxinw.dpdns.org',
      domain: 'img.wuxinw.dpdns.org',
      title: { zh: '图片压缩', en: 'Image Compressor' },
      desc: {
        zh: '基于浏览器 Canvas 本地批量压缩与尺寸缩放，支持 JPEG / WebP / PNG 转换及压缩率对比。',
        en: 'Privacy-first local image compression & resizing via HTML5 Canvas with JPEG/WebP/PNG conversion.',
      },
      keywords: 'image compress resize jpeg webp png canvas 图片 压缩 裁剪 缩放 批量',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    },
    {
      id: 'robots-generator',
      category: 'seo',
      tone: 'emerald',
      url: 'https://robots.wuxinw.dpdns.org',
      domain: 'robots.wuxinw.dpdns.org',
      title: { zh: 'Robots.txt 生成', en: 'Robots.txt Generator' },
      desc: {
        zh: '可视化配置搜索引擎与 AI 爬虫规则，内置常用模板、实时校验与语法高亮预览，一键下载。',
        en: 'Visual robots.txt builder with search & AI crawler presets, live validation, syntax preview, and download.',
      },
      keywords: 'robots.txt seo crawler bot googlebot gptbot disallow allow 爬虫 搜索引擎',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/></svg>',
    },
    {
      id: 'sitemap-generator',
      category: 'seo',
      tone: 'teal',
      url: 'https://sitemap.wuxinw.dpdns.org',
      domain: 'sitemap.wuxinw.dpdns.org',
      title: { zh: 'Sitemap 生成', en: 'Sitemap Generator' },
      desc: {
        zh: '批量导入网址自动去重校验，快速生成标准 sitemap.xml，支持 lastmod、更新频率与权重设置。',
        en: 'Batch-import & deduplicate URLs to generate valid sitemap.xml with lastmod, changefreq, and priority.',
      },
      keywords: 'sitemap xml seo url google baidu 网站地图 索引 批量',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5V12m0 0H5v4.5M12 12h7v4.5"/></svg>',
    },
  ];

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').toLowerCase();
      if (q === 'zh' || q.startsWith('zh-')) {
        localStorage.setItem(LANG_STORAGE_KEY, 'zh');
        return 'zh';
      }
      if (q === 'en' || q.startsWith('en-')) {
        localStorage.setItem(LANG_STORAGE_KEY, 'en');
        return 'en';
      }
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }

  const state = {
    lang: detectInitialLang(),
    category: 'all',
    query: '',
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  // Elements
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');
  const metaDescEl = document.querySelector('meta[name="description"]');
  const searchInput = document.getElementById('search-input');
  const btnClearSearch = document.getElementById('btn-clear-search');
  const categoryFilters = document.getElementById('category-filters');
  const resultsCount = document.getElementById('results-count');
  const toolsGrid = document.getElementById('tools-grid');
  const emptyState = document.getElementById('empty-state');
  const btnResetFilters = document.getElementById('btn-reset-filters');

  function getCategoryCounts() {
    const counts = { all: TOOLS.length };
    TOOLS.forEach((tool) => {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return counts;
  }

  function renderCategories() {
    const counts = getCategoryCounts();
    const labels = t('categories');
    categoryFilters.innerHTML = '';

    CATEGORY_ORDER.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cat-pill${state.category === cat ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(state.category === cat));
      btn.dataset.category = cat;

      const labelSpan = document.createElement('span');
      labelSpan.textContent = labels[cat];
      const countSpan = document.createElement('span');
      countSpan.className = 'cat-count';
      countSpan.textContent = String(counts[cat] || 0);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener('click', () => {
        state.category = cat;
        renderCategories();
        renderTools();
      });

      categoryFilters.appendChild(btn);
    });
  }

  function matchesQuery(tool, q) {
    if (!q) return true;
    const needle = q.toLowerCase();
    const haystack = [
      tool.title.zh,
      tool.title.en,
      tool.desc.zh,
      tool.desc.en,
      tool.domain,
      tool.keywords,
      I18N.zh.categories[tool.category],
      I18N.en.categories[tool.category],
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(needle);
  }

  function renderTools() {
    const q = state.query.trim();
    const filtered = TOOLS.filter(
      (tool) => (state.category === 'all' || tool.category === state.category) && matchesQuery(tool, q)
    );

    resultsCount.textContent = t('resultsCount')(filtered.length, TOOLS.length);
    btnClearSearch.classList.toggle('hidden', q.length === 0);

    toolsGrid.innerHTML = '';
    if (filtered.length === 0) {
      toolsGrid.classList.add('hidden');
      emptyState.classList.remove('hidden');
      return;
    }

    toolsGrid.classList.remove('hidden');
    emptyState.classList.add('hidden');

    const catLabels = t('categories');
    const ctaLabel = t('openCta');

    filtered.forEach((tool) => {
      const card = document.createElement('a');
      card.className = 'tool-card';
      card.href = `${tool.url}/?lang=${state.lang}`;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.dataset.toolId = tool.id;

      card.innerHTML = `
        <div class="tool-card-top">
          <span class="tool-icon tone-${tool.tone}" aria-hidden="true">${tool.icon}</span>
          <span class="tool-cat-tag">${catLabels[tool.category]}</span>
        </div>
        <h3 class="tool-title"></h3>
        <p class="tool-desc"></p>
        <div class="tool-card-footer">
          <span class="tool-domain"></span>
          <span class="tool-cta">
            <span></span>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </div>
      `;

      card.querySelector('.tool-title').textContent = tool.title[state.lang];
      card.querySelector('.tool-desc').textContent = tool.desc[state.lang];
      card.querySelector('.tool-domain').textContent = tool.domain;
      card.querySelector('.tool-cta span').textContent = ctaLabel;

      toolsGrid.appendChild(card);
    });
  }

  function applyLanguage(lang, persist = true) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, state.lang);
      } catch {
        // ignore
      }
    }

    document.documentElement.lang = t('htmlLang');
    document.title = t('pageTitle');
    if (metaDescEl) metaDescEl.setAttribute('content', t('metaDesc'));

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18n];
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18nPlaceholder];
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18nTitle];
      if (typeof val === 'string') el.setAttribute('title', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18nAria];
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    renderCategories();
    renderTools();
  }

  // Events
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang, true);
    });
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    renderTools();
  });

  btnClearSearch.addEventListener('click', () => {
    searchInput.value = '';
    state.query = '';
    renderTools();
    searchInput.focus();
  });

  btnResetFilters.addEventListener('click', () => {
    searchInput.value = '';
    state.query = '';
    state.category = 'all';
    renderCategories();
    renderTools();
    searchInput.focus();
  });

  // Init
  applyLanguage(state.lang, false);
})();
