// errorCatalog.js
export const ERROR_CATALOG = {
  NET_OFFLINE: {
    code: 'DF-101',
    clientTitle: 'Internet Connection Required',
    clientMessage: 'This tool needs an active internet connection. Please reconnect and try again, or switch to an offline tool.',
    severity: 'warning',
  },
  SERVER_UNSUPPORTED: {
    code: 'DF-204',
    clientTitle: 'Format Not Supported Yet',
    clientMessage: 'This conversion or compression is currently unavailable on the server. Try one of the supported formats below.',
    severity: 'info',
  },
  API_UNAVAILABLE: {
    code: 'DF-503',
    clientTitle: 'Service Temporarily Unavailable',
    clientMessage: 'Our processing service could not complete this request right now. Please try again in a moment.',
    severity: 'error',
  },
  FORMAT_MISMATCH: {
    code: 'DF-302',
    clientTitle: 'Unexpected File Format',
    clientMessage: 'The uploaded file does not match the starting format for this converter.',
    severity: 'warning',
  },
  PDF_ENCRYPTED: {
    code: 'DF-401',
    clientTitle: 'PDF Is Password Protected',
    clientMessage: 'Unlock this PDF first before editing or setting a new password.',
    severity: 'warning',
  },
};

// Logs technical details to your backend while returning a clean client object
export function reportAppError(tagKey, technicalDetails = {}, apiEndpoint = '') {
  const entry = ERROR_CATALOG[tagKey] || ERROR_CATALOG.API_UNAVAILABLE;

  // Background log to backend (if online & configured)
  if (navigator.onLine && apiEndpoint) {
    fetch(`${apiEndpoint}/logs/error`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: entry.code,
        tag: tagKey,
        timestamp: new Date().toISOString(),
        ...technicalDetails,
      }),
    }).catch(() => {});
  }

  return entry; // Safe to render in the React UI
}