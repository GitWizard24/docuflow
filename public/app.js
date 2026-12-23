(() => {
  'use strict';

  // Declare DOM helper FIRST to prevent ReferenceError (Temporal Dead Zone)
  const $ = (id) => document.getElementById(id);

  const APP_CONFIG = {
    name: 'DocuFlow Studio',
    version: '0.0.03b',
    onlineDailyLimit: 10,
    maxOnlineFileMB: 15,
    apiEndpoint: ''
  };

  const SETTINGS_KEY = 'docuflow_user_settings_v2';

  const ROUTES = {
  'home': {
    title: 'All-in-One Workspace',
    badge: 'OFFLINE READY',
    desc: 'Pick a specific tool from the header menus to open a focused workspace.',
    online: false,
    mode: 'compress',
    accept: '.jpg,.jpeg,.jfif,.png,.webp,.bmp,.gif,.ico,.svg,.tga,.tiff,.tif,.eps,.psd,.heic,.heif,.pdf,.txt,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.epub,.json,.html,.htm,.css,.js,.csv,.xml,.md',
    primaryLabel: 'Process Queue',
    show: ['quality', 'targetSize', 'imageFormat', 'maxWidth', 'trial', 'encrypt'],
    actions: ['btnMergePdfs', 'btnImagesToPdf', 'btnSplitPdf', 'btnNumbersPdf', 'btnWatermarkPdf', 'btnOcrCount', 'btnPassportPhoto', 'btnConvertImages']
  },
  'convert-image': {
    title: 'Image Format Converter',
    badge: 'OFFLINE READY',
    desc: 'Convert images between PNG, JPG, JFIF, WebP, BMP, ICO, SVG, TGA, TIFF, EPS, PSD, and GIF. Same-format files are skipped automatically.',
    online: false,
    mode: 'convert-image',
    accept: '.jpg,.jpeg,.jfif,.png,.webp,.bmp,.gif,.ico,.svg,.tga,.tiff,.tif,.eps,.psd,.heic,.heif',
    primaryLabel: 'Convert Images',
    show: ['imageFormat', 'maxWidth', 'trial', 'encrypt'],
    actions: ['btnConvertImages', 'btnPassportPhoto', 'btnImagesToPdf']
  },
  'compress-image': {
    title: 'Image Compressor',
    badge: 'OFFLINE READY',
    desc: 'Shrink image file size by quality % or exact target KB / MB.',
    online: false,
    mode: 'compress-image',
    accept: '.jpg,.jpeg,.jfif,.png,.webp,.bmp,.gif',
    primaryLabel: 'Compress Images',
    show: ['quality', 'targetSize', 'imageFormat', 'maxWidth', 'encrypt'],
    actions: ['btnImagesToPdf', 'btnPassportPhoto']
  },
  'pdf-tools': {
    title: 'PDF Tools',
    badge: 'OFFLINE READY',
    desc: 'Merge, edit, reorder, rotate, split, add page/Bates numbers, 2-up layout, watermark, or OCR PDFs locally.',
    online: false,
    mode: 'pdf-tools',
    accept: '.pdf,.jpg,.jpeg,.jfif,.png,.webp',
    primaryLabel: 'Open PDF Page Editor',
    show: ['encrypt'],
    actions: ['btnMergePdfs', 'btnImagesToPdf', 'btnMergeMixed', 'btnSplitPdf', 'btnNumbersPdf', 'btnTwoUpPdf', 'btnWatermarkPdf', 'btnOcrCount']
  },
  'compress-pdf': {
    title: 'PDF & Document Compressor',
    badge: 'OFFLINE READY',
    desc: 'Compress PDFs and minify HTML, CSS, JS, JSON, and TXT files in browser RAM.',
    online: false,
    mode: 'compress-pdf',
    accept: '.pdf,.txt,.html,.htm,.css,.js,.json,.csv,.xml,.md',
    primaryLabel: 'Compress PDFs & Docs',
    show: ['quality', 'encrypt'],
    actions: ['btnMergePdfs', 'btnSplitPdf', 'btnOcrCount']
  },
  'convert-pdf': {
    title: 'PDF & Document Converter',
    badge: 'HYBRID',
    desc: 'Convert PDF to Images/TXT offline. PDF ↔ DOCX/XLSX/PPTX/EPUB use the Online API when connected.',
    online: false,
    mode: 'convert-pdf',
    accept: '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.epub,.txt,.html,.md',
    primaryLabel: 'Convert Document',
    show: ['encrypt'],
    actions: ['btnOcrCount', 'btnImagesToPdf', 'btnOnlineMediaAction']
  },
  'image-tools': {
    title: 'Image Tools',
    badge: 'OFFLINE READY',
    desc: 'Create Passport Photos (35×45 mm / 2×2 in), extract text with OCR, or convert formats.',
    online: false,
    mode: 'image-tools',
    accept: '.jpg,.jpeg,.jfif,.png,.webp,.bmp,.gif,.ico,.svg,.tga,.tiff,.tif',
    primaryLabel: 'Create Passport Photo',
    show: ['imageFormat', 'maxWidth', 'trial', 'encrypt'],
    actions: ['btnPassportPhoto', 'btnOcrCount', 'btnConvertImages', 'btnImagesToPdf']
  },
  'compress-gif': {
    title: 'GIF Compressor',
    badge: 'OFFLINE READY',
    desc: 'Resize and optimize static GIF frames locally.',
    online: false,
    mode: 'compress-image',
    accept: '.gif',
    primaryLabel: 'Compress GIF',
    show: ['quality', 'maxWidth', 'encrypt'],
    actions: []
  },
  'convert-gif': {
    title: 'GIF & Others Converter',
    badge: 'OFFLINE READY',
    desc: 'Convert images to GIF or SVG wrapper locally.',
    online: false,
    mode: 'convert-image',
    accept: '.jpg,.jpeg,.png,.webp,.bmp,.gif',
    primaryLabel: 'Convert to GIF / SVG',
    show: ['imageFormat', 'trial', 'encrypt'],
    actions: ['btnConvertImages']
  },
  'video-tools': {
    title: 'Video Tools',
    badge: 'ONLINE API',
    desc: 'Requires internet connection — processed via your Online API backend.',
    online: true,
    mode: 'online',
    accept: '.mp4,.webm,.mov,.mkv,.avi',
    primaryLabel: 'Run Online Video Tool',
    show: [],
    actions: ['btnOnlineMediaAction']
  },
  'audio-tools': {
    title: 'Audio Tools',
    badge: 'ONLINE API',
    desc: 'Requires internet connection — processed via your Online API backend.',
    online: true,
    mode: 'online',
    accept: '.mp3,.wav,.m4a,.ogg,.flac',
    primaryLabel: 'Run Online Audio Tool',
    show: [],
    actions: ['btnOnlineMediaAction']
  },
  'compress-media': {
    title: 'Video & Audio Compressor',
    badge: 'ONLINE API',
    desc: 'Requires internet connection — online media compression engine.',
    online: true,
    mode: 'online',
    accept: '.mp4,.webm,.mov,.mp3,.wav,.m4a',
    primaryLabel: 'Compress Media Online',
    show: [],
    actions: ['btnOnlineMediaAction']
  },
  'convert-media': {
    title: 'Video & Audio Converter',
    badge: 'ONLINE API',
    desc: 'Requires internet connection — online media converter.',
    online: true,
    mode: 'online',
    accept: '.mp4,.webm,.mov,.mp3,.wav,.m4a,.ogg',
    primaryLabel: 'Convert Media Online',
    show: [],
    actions: ['btnOnlineMediaAction']
  }
};

  const FORMAT_EXT_MAP = {
    'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/jfif': 'jfif', 'image/png': 'png',
    'image/bmp': 'bmp', 'image/x-icon': 'ico', 'image/svg+xml': 'svg', 'image/tga': 'tga',
    'image/tiff': 'tiff', 'application/postscript': 'eps', 'image/vnd.adobe.photoshop': 'psd',
    'image/gif': 'gif', 'image/heic': 'heic', 'image/heif': 'heif'
  };

  const INLINE_ICONS = {
    offline: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    online: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    noWifi: '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/></svg>'
  };

  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  const state = { files: [], isBusy: false, onlineMode: false, route: 'home' };
  const tempRegistry = new Map();
  let autoWipeTimer = null;
  let editorPages = [];
  let deferredInstallPrompt = null;

  // Helpers
  function formatBytes(b) {
    if (!b || b <= 0) return '0 B';
    const k = 1024;
    const s = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(b) / Math.log(k));
    return `${parseFloat((b / Math.pow(k, i)).toFixed(i === 0 ? 0 : 2))} ${s[i]}`;
  }

  function showToast(msg, type = 'info') {
    const cls = type === 'error'
      ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
      : type === 'success'
        ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
        : 'bg-slate-900/95 border-indigo-500/40 text-slate-200';
    const d = document.createElement('div');
    d.className = `pointer-events-auto px-4 py-2.5 rounded-xl border text-xs shadow-lg ${cls}`;
    d.textContent = msg;
    $('toastContainer').appendChild(d);
    setTimeout(() => d.remove(), 3200);
  }

  function showUnifiedError(title, orig, msg, formats = []) {
    const box = $('unifiedErrorBox');
    box.classList.remove('hidden');
    box.innerHTML = `<div class="p-4 rounded-2xl bg-rose-950/90 border border-rose-500/40 text-rose-100 text-xs space-y-1">
      <div class="font-semibold text-sm flex justify-between">
        <span>${title}</span>
        <button type="button" onclick="document.getElementById('unifiedErrorBox').classList.add('hidden')" class="cursor-pointer">&times;</button>
      </div>
      <div><strong>Source:</strong> ${orig}</div>
      <div><strong>Details:</strong> ${msg}</div>
      ${formats.length ? `<div><strong>Supported:</strong> ${formats.join(', ')}</div>` : ''}
    </div>`;
  }

  function showSuggestions(category) {
    const map = {
      image: [
        ['Images → PDF', openImagesToPdfEditor],
        ['Passport Photo', runPassportPhoto],
        ['OCR Word Count', runOcrTool]
      ],
      pdf: [
        ['Split PDF', runSplitPdf],
        ['2 Pages / Sheet', runTwoUpPdf],
        ['Page / Bates #', runNumbersPdf],
        ['Watermark PDF', runWatermarkPdf]
      ]
    };
    const items = map[category] || [];
    if (!items.length) return;
    $('suggestionsCard').classList.remove('hidden');
    $('nextSuggestions').innerHTML = '';
    items.forEach(([label, fn]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'px-3 py-1.5 rounded-full text-xs bg-indigo-500/15 hover:bg-indigo-500/30 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30 cursor-pointer';
      b.textContent = label;
      b.addEventListener('click', fn);
      $('nextSuggestions').appendChild(b);
    });
  }

  // Live Internet Check & Online Button Gating
  async function hasInternet() {
    if (!navigator.onLine) return false;
    try {
      const r = await fetch(`./manifest.json?ping=${Date.now()}`, { cache: 'no-store' });
      return r.ok;
    } catch (_) {
      return false;
    }
  }

  function syncOnlineButtons() {
    const isOnline = navigator.onLine;
    const label = state.onlineMode && isOnline ? 'Online API' : (isOnline ? 'Offline' : 'No Internet');
    $('modeToggleIcon').innerHTML = isOnline
      ? (state.onlineMode ? INLINE_ICONS.online : INLINE_ICONS.offline)
      : INLINE_ICONS.noWifi;
    $('modeToggleLabel').textContent = label;
    if ($('aboutMode')) $('aboutMode').textContent = label;
    document.querySelectorAll('.online-only-btn').forEach(btn => {
      btn.disabled = !isOnline;
      btn.title = isOnline
        ? 'Ready — processes via Online API system'
        : 'Requires internet connection (Online API system)';
    });
  }

  function switchRoute(routeKey) {
  const r = ROUTES[routeKey] || ROUTES.home;
  state.route = routeKey;

  // 1. Update header & dropzone hints
  $('activeToolTitle').textContent = r.title;
  $('activeToolDesc').textContent = r.desc;
  $('activeToolBadge').textContent = r.badge;
  $('activeToolBadge').className = r.online
    ? 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30'
    : 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30';

  $('fileInput').setAttribute('accept', r.accept);
  $('dropzoneHint').textContent = `Accepted: ${r.accept.replace(/\./g, '').toUpperCase().split(',').join(', ')}`;

  // 2. Show/hide sidebar controls based on tool purpose
  const controlGroups = {
    quality: $('qualitySlider')?.closest('.space-y-1\\.5'),
    targetSize: $('targetSizeValue')?.closest('.grid'),
    imageFormat: $('imageFormat')?.closest('.grid'),
    maxWidth: $('maxWidth')?.closest('.grid'),
    trial: $('chkTrialExclude')?.closest('label'),
    encrypt: $('chkEncryptOutput')?.closest('label')
  };

  Object.entries(controlGroups).forEach(([key, node]) => {
    if (!node) return;
    const shouldShow = r.show.includes(key);
    node.classList.toggle('hidden', !shouldShow);
  });

  // Hide password input when encrypt is hidden
  const pwdNode = $('encryptPassword');
  if (pwdNode) pwdNode.classList.toggle('hidden', !r.show.includes('encrypt'));

  // 3. Show only relevant toolbar buttons for this tool
  const allActionIds = [
    'btnMergePdfs', 'btnImagesToPdf', 'btnMergeMixed', 'btnSplitPdf',
    'btnNumbersPdf', 'btnTwoUpPdf', 'btnWatermarkPdf', 'btnOcrCount',
    'btnPassportPhoto', 'btnConvertImages', 'btnOnlineMediaAction'
  ];
  allActionIds.forEach(id => {
    const btn = $(id);
    if (!btn) return;
    btn.classList.toggle('hidden', !r.actions.includes(id));
  });

  // 4. Update primary button label & preset format defaults
  const mainBtn = $('compressAllBtn');
  if (mainBtn) mainBtn.textContent = r.primaryLabel;

  if (routeKey === 'convert-gif') $('imageFormat').value = 'image/gif';

  if (r.online && !navigator.onLine) {
    showToast('Requires internet connection — online tool disabled while offline.', 'info');
  }
}

  // Branding & Version Update Checker
  $('footerVersion').textContent = `v${APP_CONFIG.version}`;
  $('aboutVersion').textContent = `v${APP_CONFIG.version}`;

  async function checkForAppUpdate(manual = false) {
    if (!(await hasInternet())) {
      if (manual) showToast('Offline — cannot check for updates right now.', 'info');
      return;
    }
    try {
      const res = await fetch(`./manifest.json?vcheck=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const manifest = await res.json();
      if (manifest.version && manifest.version !== APP_CONFIG.version) {
        $('updateBannerText').textContent =
          state.files.length > 0 || state.isBusy
            ? `Update v${manifest.version} available — queued until your active files are cleared.`
            : `New version v${manifest.version} is ready (current: v${APP_CONFIG.version}).`;
        $('updateBanner').classList.remove('hidden');
      } else if (manual) {
        showToast(`You are on the latest version (v${APP_CONFIG.version}).`, 'success');
      }
    } catch (_) {
      if (manual) showToast('Could not reach manifest.json.', 'error');
    }
  }

  // Persistent Settings
  function loadSettings() {
    try {
      const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      document.documentElement.classList.toggle('dark', (s.theme || 'dark') === 'dark');
      if (s.quality != null) {
        $('qualitySlider').value = s.quality;
        $('qualityValue').textContent = `${s.quality}%`;
      }
      if (s.imageFormat) $('imageFormat').value = s.imageFormat;
      if (s.maxWidth != null) $('maxWidth').value = String(s.maxWidth);
      if (s.targetSizeValue != null) $('targetSizeValue').value = s.targetSizeValue;
      if (s.targetSizeUnit) $('targetSizeUnit').value = s.targetSizeUnit;
      if (s.autoWipe != null) $('autoWipeSelect').value = String(s.autoWipe);
      if (typeof s.trialExclude === 'boolean') $('chkTrialExclude').checked = s.trialExclude;
      if (typeof s.encrypt === 'boolean') $('chkEncryptOutput').checked = s.encrypt;
    } catch (_) {}
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
      quality: +$('qualitySlider').value,
      imageFormat: $('imageFormat').value,
      maxWidth: $('maxWidth').value,
      targetSizeValue: $('targetSizeValue').value,
      targetSizeUnit: $('targetSizeUnit').value,
      autoWipe: $('autoWipeSelect').value,
      trialExclude: $('chkTrialExclude').checked,
      encrypt: $('chkEncryptOutput').checked
    }));
  }

  // Temp Memory Tracker
  function registerBlob(blob) {
    const url = URL.createObjectURL(blob);
    tempRegistry.set(url, blob.size || 0);
    let total = 0;
    tempRegistry.forEach(v => { total += v; });
    $('tempMemUsage').textContent = `${formatBytes(total)} (${tempRegistry.size} blobs)`;
    if (autoWipeTimer) clearTimeout(autoWipeTimer);
    const s = +$('autoWipeSelect').value || 0;
    if (s > 0) autoWipeTimer = setTimeout(wipeAll, s * 1000);
    return url;
  }

  function wipeAll() {
    tempRegistry.forEach((_, u) => { try { URL.revokeObjectURL(u); } catch (_) {} });
    tempRegistry.clear();
    state.files = [];
    editorPages = [];
    $('fileInput').value = '';
    $('tempMemUsage').textContent = '0 B (0 blobs)';
    renderQueue();
  }

  window.addEventListener('beforeunload', () => {
    tempRegistry.forEach((_, u) => { try { URL.revokeObjectURL(u); } catch (_) {} });
  });

  async function safeDownload(blob, filename) {
    let outBlob = blob;
    let outName = filename;
    const pwd = $('encryptPassword').value;
    if ($('chkEncryptOutput').checked && pwd && window.crypto?.subtle) {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(pwd), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
        km,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt']
      );
      const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, await blob.arrayBuffer());
      const combined = new Uint8Array(salt.length + iv.length + ct.byteLength);
      combined.set(salt, 0);
      combined.set(iv, salt.length);
      combined.set(new Uint8Array(ct), salt.length + iv.length);
      outBlob = new Blob([combined], { type: 'application/octet-stream' });
      outName = `${filename}.enc`;
    }
    const a = document.createElement('a');
    a.href = registerBlob(outBlob);
    a.download = outName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(`Saved ${outName}`, 'success');
  }

  // Queue
  function getCategory(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (['jpg', 'jpeg', 'jfif', 'png', 'webp', 'bmp', 'gif', 'ico', 'svg', 'tga', 'tiff', 'tif', 'eps', 'psd', 'heic', 'heif'].includes(ext) ||
        (file.type && file.type.startsWith('image/'))) return 'image';
    if (ext === 'pdf' || file.type === 'application/pdf') return 'pdf';
    if (['txt', 'html', 'htm', 'css', 'js', 'json', 'csv', 'xml', 'md'].includes(ext)) return 'text';
    return 'doc';
  }

  function addFiles(list) {
    Array.from(list || []).forEach(file => {
      state.files.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        category: getCategory(file),
        status: 'pending',
        originalUrl: registerBlob(file),
        resultBlob: null,
        outputName: file.name
      });
    });
    renderQueue();
  }

  function renderQueue() {
    const n = state.files.length;
    $('fileCountBadge').textContent = n;
    $('emptyState').classList.toggle('hidden', n > 0);
    $('compressAllBtn').disabled = n === 0;
    $('clearAllBtnTop').disabled = n === 0;
    $('downloadAllBtn').disabled = !state.files.some(f => f.resultBlob);

    $('fileList').innerHTML = state.files.map(it => `
      <div class="bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-sm font-medium truncate max-w-[260px]">${it.file.name}</span>
            <span class="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">${it.category}</span>
            <span class="text-[10px] font-mono px-1.5 py-0.5 rounded ${it.status === 'done' ? 'bg-emerald-500/15 text-emerald-500' : it.status.startsWith('excluded') ? 'bg-amber-500/15 text-amber-500' : 'bg-indigo-500/15 text-indigo-500'}">${it.status}</span>
          </div>
          <div class="text-xs text-slate-500 font-mono">${formatBytes(it.file.size)}${it.resultBlob ? ` → ${formatBytes(it.resultBlob.size)}` : ''}</div>
        </div>
        <div class="flex items-center gap-2">
          ${it.category === 'pdf' ? `<button type="button" onclick="window._editPdf('${it.id}')" class="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-500 text-xs cursor-pointer">Edit PDF</button>` : ''}
          ${it.resultBlob ? `<button type="button" onclick="window._dl('${it.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs cursor-pointer">Download</button>` : ''}
          <button type="button" onclick="window._rm('${it.id}')" class="px-2 py-1 text-slate-400 hover:text-rose-500 cursor-pointer">&times;</button>
        </div>
      </div>`).join('');
  }

  window._rm = (id) => {
    const i = state.files.findIndex(f => f.id === id);
    if (i > -1) { state.files.splice(i, 1); renderQueue(); }
  };
  window._dl = (id) => {
    const it = state.files.find(f => f.id === id);
    if (it?.resultBlob) safeDownload(it.resultBlob, it.outputName);
  };

  // Multi-Format Image Encoders
  function normExt(file) {
    const e = (file.name.split('.').pop() || '').toLowerCase();
    if (e === 'jpeg') return 'jpg';
    if (e === 'tif') return 'tiff';
    return e;
  }

  function encodeBmpFromImageData(imgData) {
    const { width, height, data } = imgData;
    const rowSize = Math.floor((24 * width + 31) / 32) * 4;
    const pixelSize = rowSize * height;
    const buf = new ArrayBuffer(54 + pixelSize);
    const dv = new DataView(buf);
    dv.setUint16(0, 0x4D42, true);
    dv.setUint32(2, 54 + pixelSize, true);
    dv.setUint32(10, 54, true);
    dv.setUint32(14, 40, true);
    dv.setInt32(18, width, true);
    dv.setInt32(22, -height, true);
    dv.setUint16(26, 1, true);
    dv.setUint16(28, 24, true);
    dv.setUint32(34, pixelSize, true);
    const out = new Uint8Array(buf);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const si = (y * width + x) * 4;
        const di = 54 + y * rowSize + x * 3;
        out[di] = data[si + 2];
        out[di + 1] = data[si + 1];
        out[di + 2] = data[si];
      }
    }
    return new Blob([buf], { type: 'image/bmp' });
  }

  function encodeTgaFromImageData(imgData) {
    const { width, height, data } = imgData;
    const buf = new ArrayBuffer(18 + width * height * 4);
    const u8 = new Uint8Array(buf);
    u8[2] = 2;
    u8[12] = width & 0xFF; u8[13] = (width >> 8) & 0xFF;
    u8[14] = height & 0xFF; u8[15] = (height >> 8) & 0xFF;
    u8[16] = 32;
    u8[17] = 0x20;
    for (let i = 0; i < width * height; i++) {
      const si = i * 4, di = 18 + i * 4;
      u8[di] = data[si + 2]; u8[di + 1] = data[si + 1]; u8[di + 2] = data[si]; u8[di + 3] = data[si + 3];
    }
    return new Blob([buf], { type: 'image/tga' });
  }

  function encodeTiffFromImageData(imgData) {
    const { width, height, data } = imgData;
    const pixelBytes = width * height * 4;
    const ifdOffset = 8, numEntries = 10, ifdSize = 2 + numEntries * 12 + 4;
    const bpsOffset = ifdOffset + ifdSize, pixelOffset = bpsOffset + 8;
    const buf = new ArrayBuffer(pixelOffset + pixelBytes);
    const dv = new DataView(buf);
    dv.setUint16(0, 0x4949, true); dv.setUint16(2, 42, true); dv.setUint32(4, ifdOffset, true); dv.setUint16(ifdOffset, numEntries, true);
    let p = ifdOffset + 2;
    const tag = (t, type, count, val) => {
      dv.setUint16(p, t, true); dv.setUint16(p + 2, type, true); dv.setUint32(p + 4, count, true); dv.setUint32(p + 8, val, true); p += 12;
    };
    tag(256, 4, 1, width); tag(257, 4, 1, height); tag(258, 3, 4, bpsOffset); tag(259, 3, 1, 1); tag(262, 3, 1, 2);
    tag(273, 4, 1, pixelOffset); tag(277, 3, 1, 4); tag(278, 4, 1, height); tag(279, 4, 1, pixelBytes); tag(338, 3, 1, 2);
    dv.setUint32(p, 0, true);
    for (let i = 0; i < 4; i++) dv.setUint16(bpsOffset + i * 2, 8, true);
    new Uint8Array(buf, pixelOffset).set(data);
    return new Blob([buf], { type: 'image/tiff' });
  }

  async function encodeIcoFromCanvas(canvas) {
    const ic = document.createElement('canvas');
    const size = Math.min(256, Math.max(16, Math.max(canvas.width, canvas.height)));
    ic.width = size; ic.height = size;
    ic.getContext('2d').drawImage(canvas, 0, 0, size, size);
    const pngBytes = new Uint8Array(await (await new Promise(r => ic.toBlob(r, 'image/png'))).arrayBuffer());
    const buf = new ArrayBuffer(22 + pngBytes.length);
    const dv = new DataView(buf);
    dv.setUint16(2, 1, true); dv.setUint16(4, 1, true);
    dv.setUint8(6, size === 256 ? 0 : size); dv.setUint8(7, size === 256 ? 0 : size);
    dv.setUint16(10, 1, true); dv.setUint16(12, 32, true);
    dv.setUint32(14, pngBytes.length, true); dv.setUint32(18, 22, true);
    new Uint8Array(buf, 22).set(pngBytes);
    return new Blob([buf], { type: 'image/x-icon' });
  }

  function encodeEpsFromImageData(imgData) {
    const { width, height, data } = imgData;
    let hex = '';
    for (let i = 0; i < width * height; i++) {
      const si = i * 4;
      hex += data[si].toString(16).padStart(2, '0') + data[si + 1].toString(16).padStart(2, '0') + data[si + 2].toString(16).padStart(2, '0');
      if ((i + 1) % 16 === 0) hex += '\n';
    }
    const eps = `%!PS-Adobe-3.0 EPSF-3.0\n%%BoundingBox: 0 0 ${width} ${height}\n${width} ${height} scale\n${width} ${height} 8 [${width} 0 0 -${height} 0 ${height}] { currentfile ${width * 3} string readhexstring pop } false 3 colorimage\n${hex}\n%%EOF\n`;
    return new Blob([eps], { type: 'application/postscript' });
  }

  function encodePsdFromImageData(imgData) {
    const { width, height, data } = imgData;
    const plane = width * height, header = 40;
    const buf = new ArrayBuffer(header + plane * 3);
    const dv = new DataView(buf), u8 = new Uint8Array(buf);
    u8[0] = 0x38; u8[1] = 0x42; u8[2] = 0x50; u8[3] = 0x53;
    dv.setUint16(4, 1, false); dv.setUint16(12, 3, false); dv.setUint32(14, height, false);
    dv.setUint32(18, width, false); dv.setUint16(22, 8, false); dv.setUint16(24, 3, false);
    let off = header;
    for (let c = 0; c < 3; c++) for (let i = 0; i < plane; i++) u8[off++] = data[i * 4 + c];
    return new Blob([buf], { type: 'image/vnd.adobe.photoshop' });
  }

  async function processImage(file, quality, fmt, maxW, targetBytes) {
    const origExt = normExt(file);
    const targetExt = fmt === 'original' ? origExt : (FORMAT_EXT_MAP[fmt] || origExt);
    if (fmt !== 'original' && origExt === targetExt) {
      const e = new Error(`Same format (.${origExt} → .${targetExt})`);
      e.isSame = true;
      throw e;
    }
    if (fmt === 'image/heic' || fmt === 'image/heif') {
      throw new Error('HEIC/HEIF encoding requires Online API connection.');
    }

    const url = URL.createObjectURL(file);
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const canvas = document.createElement('canvas');
    let scale = (maxW > 0 && img.naturalWidth > maxW) ? maxW / img.naturalWidth : 1;

    const draw = (s, bgWhite = false) => {
      canvas.width = Math.max(16, Math.round(img.naturalWidth * s));
      canvas.height = Math.max(16, Math.round(img.naturalHeight * s));
      const ctx = canvas.getContext('2d');
      if (bgWhite) { ctx.fillStyle = '#FFF'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return ctx;
    };

    let blob;
    if (fmt === 'image/bmp') blob = encodeBmpFromImageData(draw(scale, true).getImageData(0, 0, canvas.width, canvas.height));
    else if (fmt === 'image/tga') blob = encodeTgaFromImageData(draw(scale).getImageData(0, 0, canvas.width, canvas.height));
    else if (fmt === 'image/tiff') blob = encodeTiffFromImageData(draw(scale).getImageData(0, 0, canvas.width, canvas.height));
    else if (fmt === 'image/x-icon') { draw(scale); blob = await encodeIcoFromCanvas(canvas); }
    else if (fmt === 'application/postscript') blob = encodeEpsFromImageData(draw(scale, true).getImageData(0, 0, canvas.width, canvas.height));
    else if (fmt === 'image/vnd.adobe.photoshop') blob = encodePsdFromImageData(draw(scale, true).getImageData(0, 0, canvas.width, canvas.height));
    else if (fmt === 'image/svg+xml') {
      draw(scale);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}"><image href="${canvas.toDataURL('image/png')}" width="${canvas.width}" height="${canvas.height}"/></svg>`;
      blob = new Blob([svg], { type: 'image/svg+xml' });
    } else {
      const isJpgLike = fmt === 'image/jpeg' || fmt === 'image/jfif';
      const mime = isJpgLike ? 'image/jpeg' : (fmt === 'original' ? (file.type || 'image/jpeg') : fmt);
      const renderAt = (s, q) => {
        draw(s, isJpgLike);
        return new Promise(r => canvas.toBlob(r, mime === 'image/gif' ? 'image/png' : mime, q));
      };
      blob = await renderAt(scale, quality / 100);
      if (targetBytes > 0 && blob && (isJpgLike || mime === 'image/webp')) {
        for (let pass = 0; pass < 3 && blob.size > targetBytes; pass++) {
          let lo = 0.1, hi = 0.92;
          for (let s = 0; s < 5; s++) {
            const q = (lo + hi) / 2;
            blob = await renderAt(scale, q);
            if (blob.size > targetBytes) hi = q; else lo = q;
          }
          if (blob.size > targetBytes) scale *= 0.78;
        }
      }
      if (fmt === 'image/jfif' || fmt === 'image/gif') {
        blob = new Blob([await blob.arrayBuffer()], { type: fmt === 'image/jfif' ? 'image/jpeg' : 'image/gif' });
      }
    }
    URL.revokeObjectURL(url);
    return { blob, outputName: `${file.name.replace(/\.[^/.]+$/, '')}.${targetExt}` };
  }

  async function compressPdf(file, quality) {
    const src = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    const out = await PDFLib.PDFDocument.create();
    const scale = quality >= 80 ? 1.4 : quality >= 55 ? 1.1 : 0.85;
    for (let i = 1; i <= src.numPages; i++) {
      const page = await src.getPage(i);
      const vp = page.getViewport({ scale });
      const origVp = page.getViewport({ scale: 1 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width; canvas.height = vp.height;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFF'; ctx.fillRect(0, 0, vp.width, vp.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      const jpgBytes = await fetch(canvas.toDataURL('image/jpeg', Math.max(0.25, quality / 100))).then(r => r.arrayBuffer());
      const img = await out.embedJpg(jpgBytes);
      out.addPage([origVp.width, origVp.height]).drawImage(img, { x: 0, y: 0, width: origVp.width, height: origVp.height });
    }
    return {
      blob: new Blob([await out.save({ useObjectStreams: true })], { type: 'application/pdf' }),
      outputName: `${file.name.replace(/\.[^/.]+$/, '')}.compressed.pdf`
    };
  }

  async function runQueue(onlyImages = false) {
    const targets = onlyImages ? state.files.filter(f => f.category === 'image') : state.files;
    if (!targets.length) return showToast('Upload files first.', 'error');
    state.isBusy = true;
    const quality = +$('qualitySlider').value;
    const fmt = $('imageFormat').value;
    const maxW = +$('maxWidth').value;
    const tv = parseFloat($('targetSizeValue').value);
    const targetBytes = tv > 0 ? tv * ($('targetSizeUnit').value === 'MB' ? 1048576 : 1024) : 0;
    const trial = $('chkTrialExclude').checked;
    const total = targets.reduce((a, b) => a + b.file.size, 0);
    let doneBytes = 0, ok = 0, ex = 0;

    $('progressContainer').classList.remove('hidden');
    for (let i = 0; i < targets.length; i++) {
      const it = targets[i];
      $('progressLabel').textContent = `Processing ${it.file.name} (${i + 1}/${targets.length})...`;
      try {
        let res;
        if (it.category === 'image') res = await processImage(it.file, quality, fmt, maxW, targetBytes);
        else if (it.category === 'pdf') res = await compressPdf(it.file, quality);
        else if (it.category === 'text') {
          let t = await it.file.text();
          const ext = (it.file.name.split('.').pop() || '').toLowerCase();
          if (ext === 'html' || ext === 'htm' || ext === 'xml') t = t.replace(/\x3C!--[\s\S]*?--\x3E/g, '').replace(/>\s+</g, '><').trim();
          else if (ext === 'css') t = t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').trim();
          else if (ext === 'json') { try { t = JSON.stringify(JSON.parse(t)); } catch (_) {} }
          res = { blob: new Blob([t], { type: 'text/plain' }), outputName: `${it.file.name.replace(/\.[^/.]+$/, '')}.min.${ext}` };
        } else {
          const zip = new JSZip();
          zip.file(it.file.name, it.file);
          res = { blob: await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } }), outputName: `${it.file.name.replace(/\.[^/.]+$/, '')}.zip` };
        }
        it.resultBlob = res.blob;
        it.outputName = res.outputName;
        it.status = 'done';
        ok++;
      } catch (err) {
        ex++;
        it.status = err.isSame ? 'excluded (same)' : 'excluded (error)';
        if (!trial) { showUnifiedError('Stopped', it.file.name, err.message); break; }
      }
      doneBytes += it.file.size;
      const pct = Math.round((doneBytes / Math.max(1, total)) * 100);
      $('progressBytes').textContent = `${formatBytes(doneBytes)} / ${formatBytes(total)}`;
      $('progressBar').style.width = `${pct}%`;
      $('progressPercent').textContent = `${pct}%`;
      renderQueue();
    }
    state.isBusy = false;
    $('progressSummary').textContent = `Done: ${ok} succeeded, ${ex} excluded.`;
    showToast(`${ok} done · ${ex} excluded`, ok > 0 ? 'success' : 'info');
    if (targets[0]) showSuggestions(targets[0].category);
  }

  // PDF Page Editor Modal
  function openEditor(title, filename) {
    $('pdfEditorTitle').textContent = title;
    $('pdfEditorFilename').value = filename;
    $('pdfEditorModal').classList.remove('hidden');
    $('pdfEditorModal').classList.add('flex');
  }
  function closeEditor() {
    $('pdfEditorModal').classList.add('hidden');
    $('pdfEditorModal').classList.remove('flex');
  }
  function renderEditorGrid() {
    $('pdfEditorPageCount').textContent = `${editorPages.length} pages`;
    $('pdfEditorGrid').innerHTML = editorPages.map((p, i) => `
      <div class="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2 flex flex-col gap-1.5">
        <div class="aspect-[3/4] flex items-center justify-center overflow-hidden bg-slate-900 rounded-lg">
          <img src="${p.thumb}" class="max-w-full max-h-full object-contain" style="transform: rotate(${p.rot}deg)" />
        </div>
        <div class="text-[10px] truncate">${p.label}</div>
        <div class="flex justify-between text-xs">
          <div class="flex gap-1">
            <button type="button" onclick="window._mvPg(${i},-1)" class="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 cursor-pointer">←</button>
            <button type="button" onclick="window._mvPg(${i},1)" class="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 cursor-pointer">→</button>
          </div>
          <div class="flex gap-1">
            <button type="button" onclick="window._rtPg(${i})" class="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-500 cursor-pointer">⟳</button>
            <button type="button" onclick="window._dlPg(${i})" class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-500 cursor-pointer">×</button>
          </div>
        </div>
      </div>`).join('');
  }
  window._mvPg = (i, d) => { const t = i + d; if (t < 0 || t >= editorPages.length) return; [editorPages[i], editorPages[t]] = [editorPages[t], editorPages[i]]; renderEditorGrid(); };
  window._rtPg = (i) => { editorPages[i].rot = (editorPages[i].rot + 90) % 360; renderEditorGrid(); };
  window._dlPg = (i) => { editorPages.splice(i, 1); renderEditorGrid(); };

  async function loadPdfPages(pdfItems) {
    const list = [];
    for (const it of pdfItems) {
      const bytes = new Uint8Array(await it.file.arrayBuffer());
      const doc = await pdfjsLib.getDocument({ data: bytes.slice() }).promise;
      for (let p = 1; p <= doc.numPages; p++) {
        const page = await doc.getPage(p);
        const vp = page.getViewport({ scale: 0.4 });
        const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
        const ctx = c.getContext('2d'); ctx.fillStyle = '#FFF'; ctx.fillRect(0, 0, vp.width, vp.height);
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
        list.push({ type: 'pdf', bytes, idx: p - 1, thumb: c.toDataURL('image/jpeg', 0.7), rot: 0, label: `${it.file.name} p${p}` });
      }
    }
    return list;
  }

  async function loadImagePages(imgItems) {
    const list = [];
    for (const it of imgItems) {
      list.push({ type: 'image', file: it.file, bytes: new Uint8Array(await it.file.arrayBuffer()), thumb: it.originalUrl, rot: 0, label: it.file.name });
    }
    return list;
  }

  async function openMergePdfsEditor() {
    const pdfs = state.files.filter(f => f.category === 'pdf');
    if (pdfs.length < 2) return showUnifiedError('Need 2+ PDFs', `${pdfs.length} PDF(s)`, 'Upload at least 2 PDF files to merge.', ['pdf']);
    openEditor('Merge & Edit PDFs', 'merged.pdf');
    editorPages = await loadPdfPages(pdfs);
    renderEditorGrid();
  }
  async function openImagesToPdfEditor() {
    const imgs = state.files.filter(f => f.category === 'image');
    if (!imgs.length) return showUnifiedError('No Images Found', '0 images', 'Upload at least 1 PNG/JPG/WebP image.', ['png', 'jpg', 'webp']);
    openEditor('Create PDF from Images', 'images-to-pdf.pdf');
    editorPages = await loadImagePages(imgs);
    renderEditorGrid();
  }
  async function openMixedEditor() {
    const mixed = state.files.filter(f => f.category === 'pdf' || f.category === 'image');
    if (!mixed.length) return showUnifiedError('Queue Empty', '0 files', 'Upload PDFs and/or images first.', ['pdf', 'png', 'jpg', 'webp']);
    openEditor('Merge PDFs + Images', 'combined.pdf');
    editorPages = [];
    for (const it of mixed) {
      if (it.category === 'pdf') editorPages.push(...await loadPdfPages([it]));
      else editorPages.push(...await loadImagePages([it]));
    }
    renderEditorGrid();
  }
  window._editPdf = async (id) => {
    const it = state.files.find(f => f.id === id);
    if (!it) return;
    openEditor(`Edit ${it.file.name}`, `${it.file.name.replace(/\.[^/.]+$/, '')}.edited.pdf`);
    editorPages = await loadPdfPages([it]);
    renderEditorGrid();
  };

  async function buildEditorPdf() {
    const out = await PDFLib.PDFDocument.create();
    const cache = new Map();
    for (const p of editorPages) {
      if (p.type === 'pdf') {
        if (!cache.has(p.bytes)) cache.set(p.bytes, await PDFLib.PDFDocument.load(p.bytes));
        const [pg] = await out.copyPages(cache.get(p.bytes), [p.idx]);
        if (p.rot) pg.setRotation(PDFLib.degrees(((pg.getRotation().angle || 0) + p.rot) % 360));
        out.addPage(pg);
      } else {
        const ext = (p.file.name.split('.').pop() || '').toLowerCase();
        let emb;
        if (p.file.type === 'image/png' || ext === 'png') emb = await out.embedPng(p.bytes);
        else if (p.file.type === 'image/jpeg' || ext === 'jpg' || ext === 'jpeg' || ext === 'jfif') emb = await out.embedJpg(p.bytes);
        else {
          const i = await new Promise((res, rej) => { const el = new Image(); el.onload = () => res(el); el.onerror = rej; el.src = p.thumb; });
          const c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
          c.getContext('2d').drawImage(i, 0, 0);
          emb = await out.embedPng(await (await fetch(c.toDataURL('image/png'))).arrayBuffer());
        }
        const w = emb.width, h = emb.height;
        const pg = out.addPage((p.rot === 90 || p.rot === 270) ? [h, w] : [w, h]);
        if (p.rot === 90) pg.drawImage(emb, { x: h, y: 0, width: w, height: h, rotate: PDFLib.degrees(90) });
        else if (p.rot === 180) pg.drawImage(emb, { x: w, y: h, width: w, height: h, rotate: PDFLib.degrees(180) });
        else if (p.rot === 270) pg.drawImage(emb, { x: 0, y: w, width: w, height: h, rotate: PDFLib.degrees(270) });
        else pg.drawImage(emb, { x: 0, y: 0, width: w, height: h });
      }
    }
    let name = ($('pdfEditorFilename').value || 'output.pdf').trim();
    if (!name.toLowerCase().endsWith('.pdf')) name += '.pdf';
    return { blob: new Blob([await out.save({ useObjectStreams: true })], { type: 'application/pdf' }), name };
  }

  // Extra PDF & Image Tools
  async function runSplitPdf() {
    const it = state.files.find(f => f.category === 'pdf');
    if (!it) return showToast('Upload a PDF first.', 'error');
    const range = prompt('Enter page range to extract (e.g. 1-2, 4):', '1');
    if (!range) return;
    const src = await PDFLib.PDFDocument.load(await it.file.arrayBuffer());
    const total = src.getPageCount(), idxs = new Set();
    range.split(',').forEach(part => {
      const m = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
      if (!m) return;
      for (let p = Math.max(1, +m[1]); p <= Math.min(total, m[2] ? +m[2] : +m[1]); p++) idxs.add(p - 1);
    });
    const out = await PDFLib.PDFDocument.create();
    (await out.copyPages(src, Array.from(idxs).sort((a, b) => a - b))).forEach(p => out.addPage(p));
    await safeDownload(new Blob([await out.save()], { type: 'application/pdf' }), `split-${it.file.name}`);
  }

  async function runNumbersPdf() {
    const it = state.files.find(f => f.category === 'pdf');
    if (!it) return showToast('Upload a PDF first.', 'error');
    const prefix = prompt('Leave blank for Page Numbers, or enter Bates prefix (e.g. DOC-):', '');
    const doc = await PDFLib.PDFDocument.load(await it.file.arrayBuffer());
    const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
    doc.getPages().forEach((pg, i) => {
      const label = prefix ? `${prefix}${String(i + 1).padStart(6, '0')}` : `Page ${i + 1} of ${doc.getPageCount()}`;
      pg.drawText(label, { x: pg.getSize().width / 2 - font.widthOfTextAtSize(label, 10) / 2, y: 18, size: 10, font, color: PDFLib.rgb(0.25, 0.25, 0.25) });
    });
    await safeDownload(new Blob([await doc.save()], { type: 'application/pdf' }), `numbered-${it.file.name}`);
  }

  async function runTwoUpPdf() {
    const it = state.files.find(f => f.category === 'pdf');
    if (!it) return showToast('Upload a PDF first.', 'error');
    const src = await PDFLib.PDFDocument.load(await it.file.arrayBuffer());
    const out = await PDFLib.PDFDocument.create();
    const embedded = await out.embedPages(src.getPages());
    for (let i = 0; i < embedded.length; i += 2) {
      const sheet = out.addPage([842, 595]);
      sheet.drawPage(embedded[i], { x: 20, y: 20, width: 390, height: 555 });
      if (embedded[i + 1]) sheet.drawPage(embedded[i + 1], { x: 432, y: 20, width: 390, height: 555 });
    }
    await safeDownload(new Blob([await out.save()], { type: 'application/pdf' }), `2up-${it.file.name}`);
  }

  async function runWatermarkPdf() {
    const it = state.files.find(f => f.category === 'pdf');
    if (!it) return showToast('Upload a PDF first.', 'error');
    const text = prompt('Watermark text:', 'CONFIDENTIAL');
    if (!text) return;
    const doc = await PDFLib.PDFDocument.load(await it.file.arrayBuffer());
    const font = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
    doc.getPages().forEach(pg => {
      const { width, height } = pg.getSize();
      pg.drawText(text, { x: width * 0.18, y: height * 0.45, size: 48, font, color: PDFLib.rgb(0.6, 0.6, 0.6), opacity: 0.3, rotate: PDFLib.degrees(35) });
    });
    await safeDownload(new Blob([await doc.save()], { type: 'application/pdf' }), `watermarked-${it.file.name}`);
  }

  async function runOcrTool() {
    const it = state.files.find(f => f.category === 'image' || f.category === 'pdf');
    if (!it) return showToast('Upload an image or PDF first.', 'error');
    if (!window.Tesseract) return showToast('OCR engine (Tesseract.js) not loaded.', 'error');
    showToast('Running OCR locally...', 'info');
    let target = it.originalUrl;
    if (it.category === 'pdf') {
      const doc = await pdfjsLib.getDocument({ data: await it.file.arrayBuffer() }).promise;
      const pg = await doc.getPage(1);
      const vp = pg.getViewport({ scale: 1.5 });
      const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
      await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      target = c;
    }
    const { data: { text } } = await Tesseract.recognize(target, 'eng');
    const t = text.trim();
    const words = t ? t.split(/\s+/).length : 0;
    const paras = t ? t.split(/\n\s*\n/).filter(Boolean).length : 0;
    $('ocrStats').textContent = `Words: ${words}  |  Paragraphs: ${paras}  |  Chars: ${t.length}`;
    $('ocrResultText').value = t;
    $('ocrModal').classList.remove('hidden');
    $('ocrModal').classList.add('flex');
  }

  async function runPassportPhoto() {
    const it = state.files.find(f => f.category === 'image');
    if (!it) return showToast('Upload a portrait photo first.', 'error');
    const isIndia = confirm('OK = India/EU (35×45 mm), Cancel = US (2×2 in)');
    const w = isIndia ? 413 : 600, h = isIndia ? 531 : 600;
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = it.originalUrl; });
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'); ctx.fillStyle = '#FFF'; ctx.fillRect(0, 0, w, h);
    const sr = img.naturalWidth / img.naturalHeight, dr = w / h;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (sr > dr) { sw = sh * dr; sx = (img.naturalWidth - sw) / 2; }
    else { sh = sw / dr; sy = (img.naturalHeight - sh) * 0.15; }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    c.toBlob(b => safeDownload(b, `passport-${it.file.name.replace(/\.[^/.]+$/, '')}.jpg`), 'image/jpeg', 0.92);
  }

  // Boot & Event Wiring
  loadSettings();
  syncOnlineButtons();

  document.querySelectorAll('.route-btn').forEach(btn => btn.addEventListener('click', () => switchRoute(btn.dataset.route)));
  $('brandHomeBtn').addEventListener('click', () => switchRoute('home'));
  $('modeToggleBtn').addEventListener('click', async () => {
    if (!state.onlineMode) {
      if (!(await hasInternet())) {
        return showUnifiedError('No Internet Connection', 'Network: Offline', 'Cannot switch to Online API mode without internet.', ['Offline PDF / Image / Doc Tools']);
      }
      state.onlineMode = true;
      showToast('Online API mode enabled.', 'info');
    } else {
      state.onlineMode = false;
      showToast('Switched to Offline private mode.', 'info');
    }
    syncOnlineButtons();
  });

  window.addEventListener('online', () => { syncOnlineButtons(); checkForAppUpdate(false); });
  window.addEventListener('offline', () => { state.onlineMode = false; syncOnlineButtons(); });

  $('themeToggleBtn').addEventListener('click', () => { document.documentElement.classList.toggle('dark'); saveSettings(); });
  ['qualitySlider', 'imageFormat', 'maxWidth', 'targetSizeValue', 'targetSizeUnit', 'autoWipeSelect', 'chkTrialExclude', 'chkEncryptOutput']
    .forEach(id => $(id)?.addEventListener('change', saveSettings));
  $('qualitySlider').addEventListener('input', (e) => { $('qualityValue').textContent = `${e.target.value}%`; saveSettings(); });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; });
  $('pwaInstallBtn').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return showToast('Use your browser menu → Install App / Add to Home Screen.', 'info');
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
  });

  $('dropzone').addEventListener('click', () => $('fileInput').click());
  $('fileInput').addEventListener('change', (e) => { addFiles(e.target.files); e.target.value = ''; });
  ['dragenter', 'dragover'].forEach(ev => $('dropzone').addEventListener(ev, (e) => { e.preventDefault(); $('dropzone').classList.add('dropzone-active'); }));
  ['dragleave', 'drop'].forEach(ev => $('dropzone').addEventListener(ev, (e) => { e.preventDefault(); $('dropzone').classList.remove('dropzone-active'); }));
  $('dropzone').addEventListener('drop', (e) => addFiles(e.dataTransfer.files));

  $('compressAllBtn').addEventListener('click', () => {
    const r = ROUTES[state.route] || ROUTES.home;
    if (r.mode === 'convert-image') return runQueue(true);
    if (r.mode === 'compress-image') return runQueue(true);
    if (r.mode === 'pdf-tools') return openMergePdfsEditor();
    if (r.mode === 'image-tools') return runPassportPhoto();
    if (r.mode === 'online') {
      if (!navigator.onLine) return showToast('Requires internet connection.', 'error');
      return showUnifiedError('Online API Endpoint Required', r.title, 'Set APP_CONFIG.apiEndpoint in app.js to run this online tool.');
    }
    return runQueue(false);
  });
  $('btnConvertImages').addEventListener('click', () => runQueue(true));
  $('clearAllBtnTop').addEventListener('click', wipeAll);
  $('btnWipeNow').addEventListener('click', wipeAll);
  $('downloadAllBtn').addEventListener('click', async () => {
    const done = state.files.filter(f => f.resultBlob);
    if (!done.length) return;
    const zip = new JSZip();
    done.forEach(f => zip.file(f.outputName, f.resultBlob));
    await safeDownload(await zip.generateAsync({ type: 'blob' }), `docuflow-${Date.now()}.zip`);
  });

  $('btnMergePdfs').addEventListener('click', openMergePdfsEditor);
  $('btnImagesToPdf').addEventListener('click', openImagesToPdfEditor);
  $('btnMergeMixed').addEventListener('click', openMixedEditor);
  $('btnSplitPdf').addEventListener('click', runSplitPdf);
  $('btnNumbersPdf').addEventListener('click', runNumbersPdf);
  $('btnTwoUpPdf').addEventListener('click', runTwoUpPdf);
  $('btnWatermarkPdf').addEventListener('click', runWatermarkPdf);
  $('btnOcrCount').addEventListener('click', runOcrTool);
  $('btnPassportPhoto').addEventListener('click', runPassportPhoto);
  $('btnOnlineMediaAction').addEventListener('click', () => {
    if (!navigator.onLine) return showToast('Requires internet connection.', 'error');
    showUnifiedError('Online API Endpoint Required', 'Video / Audio / Office / HEIC', 'Set APP_CONFIG.apiEndpoint in app.js to process online-only formats.');
  });

  $('closePdfEditorBtn').addEventListener('click', closeEditor);
  $('btnPdfEditorCancel').addEventListener('click', closeEditor);
  $('btnPdfEditorDownload').addEventListener('click', async () => {
    const res = await buildEditorPdf();
    if (res) { await safeDownload(res.blob, res.name); closeEditor(); }
  });
  $('btnPdfEditorAddQueue').addEventListener('click', async () => {
    const res = await buildEditorPdf();
    if (res) { addFiles([new File([res.blob], res.name, { type: 'application/pdf' })]); closeEditor(); }
  });

  $('closeOcrBtn').addEventListener('click', () => $('ocrModal').classList.add('hidden'));
  $('copyOcrBtn').addEventListener('click', () => {
    navigator.clipboard.writeText($('ocrResultText').value);
    showToast('OCR text copied!', 'success');
  });

  $('aboutUsBtn').addEventListener('click', () => { $('aboutModal').classList.remove('hidden'); $('aboutModal').classList.add('flex'); });
  $('closeAboutBtn').addEventListener('click', () => $('aboutModal').classList.add('hidden'));
  $('aboutCloseFooterBtn').addEventListener('click', () => $('aboutModal').classList.add('hidden'));
  $('checkUpdateBtn').addEventListener('click', () => checkForAppUpdate(true));
  $('updateApplyBtn').addEventListener('click', () => {
    if (state.files.length > 0 || state.isBusy) return showToast('Clear your queue before reloading.', 'info');
    if (navigator.serviceWorker?.controller) navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
    location.reload();
  });

  setTimeout(() => checkForAppUpdate(false), 2500);
})();