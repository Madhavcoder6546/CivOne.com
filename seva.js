/* SEVA 2.0 front-end demo interactions
   Demo only: authentication and assistant replies are simulated in the browser.
   OCR, category filtering and application tracking are already embedded in index.html.
*/
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const safeText = (value) => String(value ?? '').trim();

  // -------------------- Demo authentication --------------------
  const modal = $('auth-modal');
  const loginPanel = $('auth-login-panel');
  const registerPanel = $('auth-register-panel');
  const forgotPanel = $('auth-forgot-panel');
  const authUser = $('auth-user');
  const loginButton = $('auth-open-login');

  function showAuthPanel(panel) {
    if (!modal) return;
    modal.classList.add('open');
    [loginPanel, registerPanel, forgotPanel].forEach((item) => {
      if (item) item.classList.toggle('auth-hidden', item !== panel);
    });
  }
  function closeAuth() { modal?.classList.remove('open'); }
  function setDemoUser(name, email) {
    const user = { name: safeText(name) || 'Demo User', email: safeText(email) };
    try { sessionStorage.setItem('sevaDemoUser', JSON.stringify(user)); } catch (_) {}
    if ($('auth-user-name')) $('auth-user-name').textContent = user.name;
    if ($('auth-avatar')) $('auth-avatar').textContent = user.name.charAt(0).toUpperCase();
    if (authUser) authUser.style.display = 'inline-flex';
    if (loginButton) loginButton.style.display = 'none';
    closeAuth();
  }
  function restoreDemoUser() {
    try {
      const user = JSON.parse(sessionStorage.getItem('sevaDemoUser') || 'null');
      if (user?.name) setDemoUser(user.name, user.email);
    } catch (_) {}
  }
  loginButton?.addEventListener('click', () => showAuthPanel(loginPanel));
  $('auth-close')?.addEventListener('click', closeAuth);
  modal?.addEventListener('click', (event) => { if (event.target === modal) closeAuth(); });
  $('auth-show-register')?.addEventListener('click', () => showAuthPanel(registerPanel));
  $('auth-show-login')?.addEventListener('click', () => showAuthPanel(loginPanel));
  $('auth-forgot')?.addEventListener('click', () => showAuthPanel(forgotPanel));
  $('auth-back-login')?.addEventListener('click', () => showAuthPanel(loginPanel));
  $('auth-logout')?.addEventListener('click', () => {
    try { sessionStorage.removeItem('sevaDemoUser'); } catch (_) {}
    if (authUser) authUser.style.display = 'none';
    if (loginButton) loginButton.style.display = '';
  });
  document.querySelectorAll('.auth-toggle-password').forEach((button) => {
    button.addEventListener('click', () => {
      const field = $(button.dataset.target);
      if (!field) return;
      field.type = field.type === 'password' ? 'text' : 'password';
      button.textContent = field.type === 'password' ? 'Show' : 'Hide';
    });
  });
  $('login-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = safeText($('login-email')?.value);
    const password = safeText($('login-password')?.value);
    const message = $('login-message');
    if (!email || password.length < 8) {
      if (message) message.textContent = 'Enter a valid email and a password of at least 8 characters.';
      return;
    }
    if (message) message.textContent = 'Demo sign-in successful.';
    setDemoUser(email.split('@')[0], email);
  });
  $('register-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = safeText($('register-name')?.value);
    const email = safeText($('register-email')?.value);
    const password = safeText($('register-password')?.value);
    const confirm = safeText($('register-confirm')?.value);
    const message = $('register-message');
    if (password.length < 8 || password !== confirm) {
      if (message) message.textContent = 'Passwords must match and contain at least 8 characters.';
      return;
    }
    if (!$('register-terms')?.checked) {
      if (message) message.textContent = 'Please accept the demo terms to continue.';
      return;
    }
    if (message) message.textContent = 'Demo account created successfully.';
    setDemoUser(name, email);
  });
  $('forgot-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = $('forgot-message');
    if (message) message.textContent = 'Demo only: no password reset email was sent.';
  });
  $('auth-google')?.addEventListener('click', () => {
    const message = $('login-message');
    if (message) message.textContent = 'Google sign-in is not connected in this demo. Use the email form.';
  });
  restoreDemoUser();

  // -------------------- Local scheme-help assistant --------------------
  const chatForm = $('ai-chat-form');
  const chatInput = $('ai-input');
  const chatMessages = $('ai-messages');
  const chatStatus = $('ai-status');
  const chatPanel = $('ai-panel');
  const chatLauncher = $('ai-launcher');
  function addChatMessage(text, who) {
    if (!chatMessages) return;
    const message = document.createElement('div');
    message.className = `ai-message ${who}`;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  function localSchemeAnswer(question) {
    const q = question.toLocaleLowerCase();
    const cards = Array.from(document.querySelectorAll('.scheme-card'));
    const matched = cards.find((card) => {
      const title = card.querySelector('h3')?.textContent || '';
      return title && q.includes(title.toLocaleLowerCase());
    });
    if (matched) {
      const title = matched.querySelector('h3')?.textContent || 'Selected scheme';
      const details = matched.innerText.replace(/\s+/g, ' ').trim();
      return `${title}: ${details.slice(0, 650)}. Please confirm current rules with the official department.`;
    }
    const keywordMatches = cards.filter((card) => {
      const text = card.innerText.toLocaleLowerCase();
      return q.split(/\W+/).filter((word) => word.length > 3).some((word) => text.includes(word));
    }).slice(0, 2);
    if (keywordMatches.length) {
      return 'Here is related information from the SEVA demo: ' + keywordMatches.map((card) => card.innerText.replace(/\s+/g, ' ').trim().slice(0, 300)).join(' | ') + ' Please verify details with the official department.';
    }
    return 'I can help you explore the schemes listed on this demo website. Ask using a scheme name or a topic such as education, agriculture, health, housing or eligibility. This assistant uses sample website text only; it is not connected to a live AI service.';
  }
  chatLauncher?.addEventListener('click', () => {
    const open = chatPanel?.classList.toggle('open');
    chatLauncher.setAttribute('aria-expanded', String(!!open));
  });
  $('ai-close')?.addEventListener('click', () => {
    chatPanel?.classList.remove('open');
    chatLauncher?.setAttribute('aria-expanded', 'false');
  });
  chatForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = safeText(chatInput?.value);
    if (!question) return;
    addChatMessage(question, 'user');
    if (chatInput) chatInput.value = '';
    if (chatStatus) chatStatus.textContent = 'Preparing sample response…';
    window.setTimeout(() => {
      addChatMessage(localSchemeAnswer(question), 'bot');
      if (chatStatus) chatStatus.textContent = 'Demo response · based on website content';
    }, 450);
  });

  // -------------------- Browser speech-to-text --------------------
  const mic = $('ai-mic');
  let recognition = null;
  mic?.addEventListener('click', () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (chatStatus) chatStatus.textContent = 'Speech recognition is not supported by this browser. Try Chrome.';
      return;
    }
    if (recognition) { recognition.stop(); recognition = null; mic.classList.remove('listening'); mic.textContent = '🎙 Speak'; return; }
    recognition = new SpeechRecognition();
    recognition.lang = $('ai-language')?.value || 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => { mic.classList.add('listening'); mic.textContent = 'Listening…'; if (chatStatus) chatStatus.textContent = 'Listening for speech…'; };
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (chatInput) chatInput.value = `${chatInput.value} ${transcript}`.trim();
    };
    recognition.onerror = () => { if (chatStatus) chatStatus.textContent = 'Could not recognise speech. Please try again.'; };
    recognition.onend = () => { mic.classList.remove('listening'); mic.textContent = '🎙 Speak'; recognition = null; };
    try { recognition.start(); } catch (_) { if (chatStatus) chatStatus.textContent = 'Microphone could not start. Check browser permissions.'; recognition = null; }
  });

  // -------------------- Small navigation helpers --------------------
  document.querySelectorAll('.primary-navigation a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.primary-navigation a').forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });
})();
