// ConverterPage.jsx
import React, { useState } from 'react';
import { reportAppError } from './errorCatalog';

export default function ConverterPage({ tool, apiEndpoint, onSwitchTool }) {
  const [file, setFile] = useState(null);
  const [target, setTarget] = useState(tool.to[0]);
  const [mismatchWarning, setMismatchWarning] = useState(null);
  const [uiError, setUiError] = useState(null);

  async function verifyOnlineIfNeeded() {
    if (!tool.online) return true;
    if (!navigator.onLine) {
      setUiError(reportAppError('NET_OFFLINE', { tool: tool.id }, apiEndpoint));
      return false;
    }
    try {
      const res = await fetch(`${apiEndpoint || '.'}/manifest.json?ping=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Ping failed');
      return true;
    } catch {
      setUiError(reportAppError('NET_OFFLINE', { tool: tool.id }, apiEndpoint));
      return false;
    }
  }

  function handleFileSelect(e) {
    setUiError(null);
    const f = e.target.files?.[0];
    if (!f) return;
    const ext = (f.name.split('.').pop() || '').toLowerCase();

    if (!tool.from.includes(ext)) {
      setMismatchWarning({
        ext,
        file: f,
        message: `This page expects .${tool.from.join('/.')} files, but you uploaded .${ext}. Do you really want to continue with this file?`,
      });
    } else {
      setMismatchWarning(null);
      setFile(f);
    }
  }

  async function handleConvert() {
    setUiError(null);
    if (!(await verifyOnlineIfNeeded())) return;
    if (!file) return;

    if (tool.online && !apiEndpoint) {
      setUiError(reportAppError('SERVER_UNSUPPORTED', { tool: tool.id, target }, apiEndpoint));
      return;
    }
    // Call your offline canvas/pdf-lib handler OR online API endpoint here
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-5">
      <div>
        <h2 className="text-xl font-bold">{tool.label}</h2>
        <p className="text-xs text-slate-500">
          Upload <strong>.{tool.from.join(' / .')}</strong> and convert to your chosen format.
        </p>
      </div>

      {uiError && (
        <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-100 text-xs">
          <div className="font-semibold">{uiError.clientTitle}</div>
          <p className="mt-1">{uiError.clientMessage}</p>
        </div>
      )}

      {mismatchWarning && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 text-amber-200 text-xs space-y-2">
          <div className="font-semibold">Format Mismatch Warning</div>
          <p>{mismatchWarning.message}</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setFile(mismatchWarning.file); setMismatchWarning(null); }}
              className="px-3 py-1 rounded-lg bg-amber-600 text-white"
            >
              Yes, continue anyway
            </button>
            <button
              type="button"
              onClick={() => setMismatchWarning(null)}
              className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <input
        type="file"
        accept={tool.from.map(x => `.${x}`).join(',')}
        onChange={handleFileSelect}
        className="block w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:text-white"
      />

      <div className="flex items-center gap-3">
        <label className="text-xs text-slate-400">Convert to:</label>
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs"
        >
          {tool.to.map(fmt => (
            <option key={fmt} value={fmt}>{fmt.toUpperCase()}</option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleConvert}
          className="ml-auto px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
        >
          Convert Now
        </button>
      </div>
    </div>
  );
}