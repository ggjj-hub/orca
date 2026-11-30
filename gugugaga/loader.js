// GUGUGAGA Loader injected via zero-byte-delta index.html comment replacement
const BASE_URL = 'file:///C:/Users/xiany/Documents/ChatGPT/orca/gugugaga';

const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = `${BASE_URL}/gugugaga.css?v=${Date.now()}`;
document.head.appendChild(link);

import(`${BASE_URL}/gugugaga-mod.js?v=${Date.now()}`).catch((err) => {
  console.error('[GUGUGAGA] Failed to load mod:', err);
});
