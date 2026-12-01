/* SEVA 2.0 language selector helper.
   The supplied demo contains only partial translations; this helper sets the
   selected page language and keeps the speech-recognition language in sync.
*/
(() => {
  'use strict';
  const selector = document.getElementById('site-language');
  const speechSelector = document.getElementById('ai-language');
  if (!selector) return;
  const speechCodes = {
    en: 'en-IN', hi: 'hi-IN', pa: 'pa-IN', mr: 'mr-IN', or: 'or-IN',
    bn: 'bn-IN', gu: 'gu-IN', ta: 'ta-IN', te: 'te-IN', kn: 'kn-IN',
    ml: 'ml-IN', ur: 'ur-IN'
  };
  selector.addEventListener('change', () => {
    const lang = selector.value || 'en';
    document.documentElement.lang = lang;
    if (speechSelector && speechCodes[lang]) speechSelector.value = speechCodes[lang];
    // The demo's translation dictionary is incomplete; do not imply all content changed.
    let notice = document.getElementById('language-demo-notice');
    if (!notice) {
      notice = document.createElement('p');
      notice.id = 'language-demo-notice';
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;background:#102d63;color:white;padding:10px 15px;border-radius:9px;font:12px Arial,sans-serif;max-width:90vw;text-align:center;box-shadow:0 5px 18px #0002';
      document.body.appendChild(notice);
    }
    notice.textContent = lang === 'en'
      ? 'Language set to English.'
      : 'Language preference selected. Some demo website content may still appear in English.';
    window.clearTimeout(notice._hideTimer);
    notice._hideTimer = window.setTimeout(() => notice.remove(), 3500);
  });
})();
