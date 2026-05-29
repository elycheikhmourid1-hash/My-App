/* ============================================
   AImouridAI Agency - JavaScript Engine
   ============================================ */

(function () {
  'use strict';

  /* ---- Loading Screen ---- */
  function initLoader() {
    const loader = document.getElementById('loading');
    const bar = document.getElementById('loadBar');
    const text = document.getElementById('loadProgress');
    if (!loader) return;
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) { p = 100; clearInterval(iv); }
      if (bar) bar.style.width = p + '%';
      if (text) text.textContent = Math.round(p) + '%';
      if (p >= 100) {
        setTimeout(() => loader.classList.add('hidden'), 300);
      }
    }, 120);
  }

  /* ---- Theme ---- */
  function initTheme() {
    const btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    const saved = localStorage.getItem('theme') || 'dark';
    applyTheme(saved);
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const icon = document.querySelector('.theme-toggle i');
    if (icon) { icon.className = t === 'light' ? 'fas fa-moon' : 'fas fa-sun'; }
  }

  /* ---- Mobile nav ---- */
  function initNav() {
    const burger = document.querySelector('.hamburger');
    const menu = document.querySelector('.nav-menu');
    if (!burger || !menu) return;
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      menu.classList.toggle('open');
    });
    menu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('open');
        menu.classList.remove('open');
      });
    });
  }

  /* ---- Active nav on scroll ---- */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const a = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
          if (a) a.classList.add('active');
        }
      });
    }, { threshold: 0.35 });
    sections.forEach(s => io.observe(s));
  }

  /* ---- Sticky header shadow ---- */
  function initHeader() {
    const header = document.querySelector('.header');
    if (!header) return;
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 10 ? '0 1px 20px rgba(0,0,0,0.4)' : 'none';
    }, { passive: true });
  }

  /* ---- Scroll to top ---- */
  function initScrollTop() {
    const btn = document.querySelector('.scroll-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---- Reveal on scroll ---- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');
    if (!els.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  }

  /* ---- Skill progress bars ---- */
  function initSkills() {
    const bars = document.querySelectorAll('.skill-progress[data-width]');
    if (!bars.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.width + '%';
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach(b => io.observe(b));
  }

  /* ---- Counter animations ---- */
  function initCounters() {
    const els = document.querySelectorAll('.stat-number[data-target]');
    if (!els.length) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const target = +e.target.dataset.target;
        const suffix = e.target.dataset.suffix || '+';
        const dur = 1800;
        const step = dur / target;
        let cur = 0;
        const iv = setInterval(() => {
          cur += Math.ceil(target / (dur / 16));
          if (cur >= target) { cur = target; clearInterval(iv); }
          e.target.textContent = cur + suffix;
        }, 16);
        io.unobserve(e.target);
      });
    }, { threshold: 0.5 });
    els.forEach(el => io.observe(el));
  }

  /* ---- Typing effect ---- */
  function initTyping() {
    const el = document.getElementById('typingText');
    if (!el) return;
    const phrases = [
      'AI/ML Data Annotator',
      'Full-Stack Developer',
      'Digital Entrepreneur',
      'AI Solutions Architect',
      'E-commerce Expert',
    ];
    let pi = 0, ci = 0, deleting = false;
    function tick() {
      const phrase = phrases[pi];
      el.textContent = deleting ? phrase.substring(0, ci--) : phrase.substring(0, ci++);
      let delay = deleting ? 60 : 100;
      if (!deleting && ci > phrase.length) { delay = 2000; deleting = true; }
      else if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0; delay = 400; }
      setTimeout(tick, delay);
    }
    tick();
  }

  /* ---- Contact form ---- */
  function initForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const success = document.getElementById('formSuccess');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      await new Promise(r => setTimeout(r, 1200));
      btn.innerHTML = orig;
      btn.disabled = false;
      form.reset();
      if (success) { success.classList.add('visible'); setTimeout(() => success.classList.remove('visible'), 5000); }
    });
  }

  /* ---- Current year ---- */
  function initYear() {
    const el = document.getElementById('currentYear');
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---- AI Chat ---- */
  const KB = {
    greetings: ['hello','hi','hey','good','morning','afternoon','evening','salut','bonjour','hola','مرحبا','السلام'],
    about: ['who','about','yourself','ely','mourid','tell me','background','experience','years'],
    skills: ['skill','skills','tech','technology','stack','what can','know','expertise','python','react','javascript','ml','ai','machine learning'],
    services: ['service','services','offer','provide','do you','help','what do','pricing','hire','work'],
    projects: ['project','projects','portfolio','built','created','work','made','demo'],
    contact: ['contact','email','phone','reach','get in touch','schedule','call','message'],
    domains: ['domain','website','aicoredigital','arabvisa','quicksale','elystore','store','shopify'],
    price: ['price','cost','rate','charge','how much','fee','quote','budget'],
  };

  const REPLIES = {
    greetings: ['Hello! I\'m the AImouridAI assistant. I\'m here to help you learn about Ely\'s services. What can I help you with?', 'Hi there! Welcome to AImouridAI. How can I assist you today?'],
    about: ['Ely Cheikh Mourid is an AI Expert & Entrepreneur with 5+ years of experience in AI/ML data annotation, web development, and digital entrepreneurship. He has worked with 100+ clients across 50+ projects worldwide.'],
    skills: ['Ely specializes in:\n• AI/ML Data Annotation (95%)\n• Web Development — React, Node.js, JS (90%)\n• Data Analysis — Python, Pandas, SQL (88%)\n• E-commerce — Shopify, WooCommerce (85%)\n\nWhat specific skill would you like to know more about?'],
    services: ['AImouridAI offers:\n• AI/ML Data Annotation & Labeling\n• Full-Stack Web Development\n• Business Analytics Dashboards\n• E-commerce Store Setup\n• Workflow Automation\n• AI Solutions Consulting\n\nWould you like details on any service?'],
    projects: ['Featured projects include:\n• AI Prediction System (95% accuracy, TensorFlow)\n• Business Analytics Dashboard (50+ companies)\n• Workflow Automation Tool (70% task reduction)\n\nVisit the Projects section to see more!'],
    contact: ['You can reach Ely at:\n📧 elycheikhmourid1@gmail.com\n📞 +1 (804) 485-3384\n🌍 Remote • Available Worldwide\n\nOr fill the contact form on this page!'],
    domains: ['Ely\'s domain portfolio includes:\n• aicoredigital.com — AI solutions hub\n• arabvisahustle.com — AI visa processing\n• cheikhquicksale.com — E-commerce\n• elystore.com — Personal brand store'],
    price: ['Pricing depends on the project scope and complexity. Contact Ely directly for a free quote:\n📧 elycheikhmourid1@gmail.com\n📞 +1 (804) 485-3384'],
    fallback: ['Great question! For detailed information, please contact Ely directly at elycheikhmourid1@gmail.com or use the contact form on this page.', 'I can help with questions about skills, services, projects, or how to get in touch. What would you like to know?'],
  };

  function getBotReply(msg) {
    const m = msg.toLowerCase();
    for (const [key, words] of Object.entries(KB)) {
      if (words.some(w => m.includes(w))) {
        const r = REPLIES[key];
        return Array.isArray(r) ? r[Math.floor(Math.random() * r.length)] : r;
      }
    }
    return REPLIES.fallback[Math.floor(Math.random() * REPLIES.fallback.length)];
  }

  function initChat() {
    const btn = document.querySelector('.ai-chat-btn');
    const container = document.querySelector('.ai-chat-container');
    const closeBtn = document.querySelector('.close-chat');
    const input = document.getElementById('chatInput');
    const sendBtn = document.querySelector('.chat-send-btn');
    const body = document.getElementById('chatBody');
    const notif = document.querySelector('.chat-notification');
    if (!btn || !container) return;

    function addMessage(text, who) {
      const msg = document.createElement('div');
      msg.className = `chat-message ${who}`;
      msg.textContent = text;
      if (body) body.appendChild(msg);
      if (body) body.scrollTop = body.scrollHeight;
    }

    function showTyping() {
      const t = document.createElement('div');
      t.className = 'chat-typing';
      t.id = 'typingIndicator';
      t.innerHTML = '<span></span><span></span><span></span>';
      if (body) { body.appendChild(t); body.scrollTop = body.scrollHeight; }
    }
    function hideTyping() {
      const t = document.getElementById('typingIndicator');
      if (t) t.remove();
    }

    function sendMessage() {
      if (!input) return;
      const text = input.value.trim();
      if (!text) return;
      addMessage(text, 'user');
      input.value = '';
      showTyping();
      setTimeout(() => { hideTyping(); addMessage(getBotReply(text), 'bot'); }, 800 + Math.random() * 600);
    }

    btn.addEventListener('click', () => {
      container.classList.toggle('open');
      if (notif) notif.style.display = 'none';
      if (container.classList.contains('open') && body && body.children.length === 0) {
        setTimeout(() => addMessage('👋 Hi! I\'m the AImouridAI assistant. Ask me about services, skills, projects, or how to hire Ely!', 'bot'), 300);
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', () => container.classList.remove('open'));
    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

    // Show notification after 4 seconds
    setTimeout(() => { if (notif && !container.classList.contains('open')) notif.style.display = 'flex'; }, 4000);
  }

  /* ---- Expose legacy API (HTML references window.GitHubPortfolio.*) ---- */
  window.GitHubPortfolio = {
    toggleChat() { document.querySelector('.ai-chat-btn')?.click(); },
    closeChat() { document.querySelector('.ai-chat-container')?.classList.remove('open'); },
    sendChatMessage() { document.querySelector('.chat-send-btn')?.click(); },
  };

  /* ---- Boot ---- */
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initTheme();
    initNav();
    initActiveNav();
    initHeader();
    initScrollTop();
    initReveal();
    initSkills();
    initCounters();
    initTyping();
    initForm();
    initYear();
    initChat();
  });
})();
