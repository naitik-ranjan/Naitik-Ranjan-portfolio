/**
 * ============================================================================
 * PORTFOLIO APPLICATION LOGIC (app.js)
 * ============================================================================
 * Modular ES6+ interactions:
 *  - Top scroll progress & ambient neural constellation canvas
 *  - Cursor-tracking card spotlight & subtle 3D perspective tilt
 *  - Hero typing tagline & live interactive CLI terminal
 *  - Command Palette (Ctrl+K / Cmd+K) for instant search & actions
 *  - Interactive Skills Inspector linked to projects
 *  - Live project search, category filtering & multi-tab architecture modal
 *  - Theme persistence, copy-to-clipboard & Formspree/Web3Forms contact form
 * ============================================================================
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'nr-portfolio-theme';
  const { SITE_LINKS = {}, SKILL_INSPECTOR = {}, PROJECTS = [] } = window.PORTFOLIO_DATA || {};
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Core DOM elements
  const rootEl = document.documentElement;
  const scrollProgressEl = document.getElementById('scroll-progress');
  const bgCanvas = document.getElementById('bg-canvas');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  // Hero typing & interactive terminal
  const typingRoleEl = document.getElementById('typing-role');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');
  const projectCountStat = document.getElementById('project-count-stat');

  // Skills Inspector
  const inspectorBadge = document.getElementById('inspector-badge');
  const inspectorLevel = document.getElementById('inspector-level');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorSummary = document.getElementById('inspector-summary');
  const inspectorProjects = document.getElementById('inspector-projects');

  // Projects & Search
  const projectsGrid = document.getElementById('projects-grid');
  const projectFiltersEl = document.getElementById('project-filters');
  const projectSearchInput = document.getElementById('project-search');

  // Project Modal
  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCategory = document.getElementById('modal-category');
  const modalStatus = document.getElementById('modal-status');
  const modalTitle = document.getElementById('modal-title');
  const modalDetails = document.getElementById('modal-details');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalArchSummary = document.getElementById('modal-arch-summary');
  const modalPipeline = document.getElementById('modal-pipeline');
  const modalSpecs = document.getElementById('modal-specs');
  const modalActions = document.getElementById('modal-actions');
  const modalTabs = document.querySelectorAll('[data-modal-tab]');
  const modalPanelOverview = document.getElementById('panel-overview');
  const modalPanelArch = document.getElementById('panel-architecture');

  // Command Palette
  const cmdPaletteTrigger = document.getElementById('cmd-palette-trigger');
  const paletteBackdrop = document.getElementById('command-palette');
  const paletteInput = document.getElementById('palette-input');
  const paletteResults = document.getElementById('palette-results');

  // Contact & Toast
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyBtnLabel = document.getElementById('copy-btn-label');
  const emailDisplay = document.getElementById('email-display');
  const toastEl = document.getElementById('toast');

  let activeCategory = 'All';
  let searchQuery = '';
  let lastFocusedTrigger = null;
  let toastTimer = null;
  let termHistory = [];
  let termHistoryIndex = -1;
  let paletteIndex = 0;
  let filteredPaletteItems = [];

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  const isPlaceholder = (value) =>
    !value || /^\[.+\]$/.test(String(value).trim()) || String(value).includes('[INSERT_');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  function toggleTheme() {
    const current = rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    rootEl.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (err) {
      // Ignore storage errors in restricted browsing modes
    }
    showToast(`Switched to ${next} mode`);
    return next;
  }

  function createIconSvg(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    if (type === 'external') {
      svg.innerHTML =
        '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>' +
        '<polyline points="15 3 21 3 21 9"></polyline>' +
        '<line x1="10" y1="14" x2="21" y2="3"></line>';
    } else {
      svg.innerHTML =
        '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>' +
        '<path d="M9 18c-4.51 2-5-2-7-2"></path>';
    }
    return svg;
  }

  async function copyEmailToClipboard() {
    const emailText = emailDisplay ? emailDisplay.textContent.trim() : SITE_LINKS.email;
    if (isPlaceholder(emailText)) {
      showToast('Add your email address in projects.js first!');
    }
    try {
      await navigator.clipboard.writeText(emailText);
    } catch (err) {
      const tempInput = document.createElement('input');
      tempInput.value = emailText;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }

    if (copyEmailBtn) {
      copyEmailBtn.classList.add('copied');
      if (copyBtnLabel) copyBtnLabel.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.classList.remove('copied');
        if (copyBtnLabel) copyBtnLabel.textContent = 'Copy';
      }, 2000);
    }
    showToast(`Copied: ${emailText}`);
  }

  /* ------------------------------------------------------------------------
     1. Scroll Progress & Ambient Neural Constellation Canvas
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    if (!scrollProgressEl) return;
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      scrollProgressEl.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  function initAmbientCanvas() {
    if (!bgCanvas || prefersReducedMotion) return;
    const ctx = bgCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let rafId = null;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      bgCanvas.width = width * dpr;
      bgCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(54, Math.max(22, Math.floor((width * height) / 28000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 1,
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(2, 132, 199, 0.32)' : 'rgba(56, 189, 248, 0.38)';
      const lineRGB = isLight ? '37, 99, 235' : '56, 189, 248';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Subtle pointer attraction/repulsion zone
        const dxMouse = mouse.x - n.x;
        const dyMouse = mouse.y - n.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < 150 && distMouse > 1) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - distMouse / 150) * 0.22})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(step);
    }

    window.addEventListener('resize', resize);
    window.addEventListener(
      'mousemove',
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );
    window.addEventListener('mouseout', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(step);
      }
    });

    resize();
    rafId = requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     2. Cursor Spotlight & Subtle 3D Card Tilt
     ------------------------------------------------------------------------ */
  function attachInteractiveCardEffects(container = document) {
    if (prefersReducedMotion) return;

    container.querySelectorAll('.spotlight-card').forEach((card) => {
      if (card.dataset.effectsBound === 'true') return;
      card.dataset.effectsBound = 'true';

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        if (card.classList.contains('tilt-card') && window.innerWidth > 900) {
          const rotateY = ((x / rect.width) - 0.5) * 5;
          const rotateX = ((0.5 - (y / rect.height))) * 5;
          card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        if (card.classList.contains('tilt-card')) {
          card.style.transform = '';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero Typing Role & Interactive Developer Terminal
     ------------------------------------------------------------------------ */
  function initTypingRole() {
    if (!typingRoleEl || prefersReducedMotion) return;

    const roles = [
      'practical software.',
      'responsive web apps.',
      'Python CLI engines.',
      'AI & hackathon prototypes.',
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
        typingRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 36);
      } else {
        charIdx++;
        typingRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 2000);
          return;
        }
        setTimeout(tick, 62);
      }
    }

    setTimeout(tick, 2200);
  }

  function initTerminal() {
    if (!terminalOutput || !terminalForm || !terminalInput) return;

    function appendPromptEcho(cmdText) {
      const line = document.createElement('div');
      line.className = 'term-entry';
      const p = document.createElement('span');
      p.className = 'term-prompt';
      p.textContent = 'naitik@bennett:~$ ';
      const c = document.createElement('span');
      c.className = 'term-cmd';
      c.textContent = cmdText;
      line.append(p, c);
      terminalOutput.appendChild(line);
    }

    function appendBlock(text, isAccent = false) {
      const pre = document.createElement('pre');
      pre.className = 'term-block';
      if (isAccent) pre.style.color = 'var(--accent-sky)';
      pre.textContent = text;
      terminalOutput.appendChild(pre);
    }

    function appendProjectsList() {
      const wrap = document.createElement('div');
      wrap.className = 'term-block';
      PROJECTS.forEach((proj, idx) => {
        const row = document.createElement('div');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'term-link-btn';
        btn.textContent = `[${idx + 1}] ${proj.title}`;
        btn.addEventListener('click', () => openProjectModal(proj, btn));
        row.appendChild(btn);
        wrap.appendChild(row);
      });
      const tip = document.createElement('div');
      tip.className = 'term-hint';
      tip.textContent = 'Tip: click any project above or type "open 1"';
      wrap.appendChild(tip);
      terminalOutput.appendChild(wrap);
    }

    function runCommand(rawCmd) {
      const cmd = rawCmd.trim();
      if (!cmd) return;

      termHistory.unshift(cmd);
      termHistoryIndex = -1;

      const lower = cmd.toLowerCase();

      if (lower === 'clear' || lower === 'cls') {
        terminalOutput.innerHTML = '';
        appendBlock('Terminal cleared. Type "help" to see available commands.');
        return;
      }

      appendPromptEcho(cmd);

      if (lower === 'help') {
        appendBlock(
          [
            'Available commands:',
            '  whoami        -> Engineer summary & location',
            '  ls projects   -> List clickable portfolio projects',
            '  open <1-3>    -> Open project architecture modal',
            '  skills        -> Core languages & web development stack',
            '  education     -> Academic timeline',
            '  neofetch      -> System & profile spec card',
            '  theme         -> Toggle dark/light theme',
            '  copy email    -> Copy email to clipboard',
            '  clear         -> Clear terminal output',
          ].join('\n')
        );
      } else if (lower === 'whoami') {
        appendBlock(
          'Naitik Ranjan · B.Tech CSE (AI) @ Bennett University (2026-2030)\nLocation: Greater Noida / Dhanbad, India'
        );
      } else if (lower === 'ls projects' || lower === 'projects' || lower === 'ls') {
        appendProjectsList();
      } else if (lower.startsWith('open ')) {
        const arg = lower.replace(/^open\s+/, '').trim();
        const byIndex = Number.parseInt(arg, 10);
        const match =
          !Number.isNaN(byIndex) && PROJECTS[byIndex - 1]
            ? PROJECTS[byIndex - 1]
            : PROJECTS.find((p) => p.id.includes(arg) || p.title.toLowerCase().includes(arg));
        if (match) {
          appendBlock(`Opening "${match.title}"...`, true);
          openProjectModal(match, terminalInput);
        } else {
          appendBlock(`Project "${arg}" not found. Try "ls projects".`);
        }
      } else if (lower === 'skills') {
        appendBlock(
          [
            'Languages : Python, JavaScript (ES6+)',
            'Web Dev   : HTML5, CSS3, Responsive UI, LocalStorage API, Git & GitHub Pages',
          ].join('\n')
        );
      } else if (lower === 'education') {
        appendBlock(
          [
            '2026-2030 | B.Tech CSE (AI) — Bennett University, Greater Noida',
            '2026      | Class XII — Himalaya Public School, Delhi',
            '2024      | Class X — Delhi Public School (DPS), Dhanbad',
          ].join('\n')
        );
      } else if (lower === 'neofetch') {
        appendBlock(
          [
            '  _   _ ____    naitik@bennett',
            ' | \\ | |  _ \\   --------------',
            ' |  \\| | |_) |  Role   : B.Tech CSE (AI) Undergrad',
            ' | |\\  |  _ <   Stack  : Python · JavaScript (ES6+)',
            ` |_| \\_|_| \\_\\  Builds : ${PROJECTS.length} active prototypes`,
            '                Mode   : ' + (rootEl.getAttribute('data-theme') || 'dark'),
          ].join('\n'),
          true
        );
      } else if (lower === 'theme') {
        const next = toggleTheme();
        appendBlock(`Theme switched to ${next}.`, true);
      } else if (lower === 'copy email' || lower === 'contact') {
        copyEmailToClipboard();
        appendBlock('Copied email address to clipboard (or jumped to contact).', true);
      } else {
        appendBlock(`zsh: command not found: ${cmd}. Type "help" for commands.`);
      }

      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    terminalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runCommand(terminalInput.value);
      terminalInput.value = '';
    });

    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' && termHistory.length) {
        e.preventDefault();
        termHistoryIndex = Math.min(termHistory.length - 1, termHistoryIndex + 1);
        terminalInput.value = termHistory[termHistoryIndex];
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        termHistoryIndex = Math.max(-1, termHistoryIndex - 1);
        terminalInput.value = termHistoryIndex >= 0 ? termHistory[termHistoryIndex] : '';
      }
    });

    document.querySelectorAll('[data-term-cmd]').forEach((chip) => {
      chip.addEventListener('click', () => {
        runCommand(chip.getAttribute('data-term-cmd'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Skills Explorer
     ------------------------------------------------------------------------ */
  function initSkillsExplorer() {
    const skillButtons = document.querySelectorAll('.skill-pill[data-skill]');
    if (!skillButtons.length || !inspectorTitle) return;

    function selectSkill(skillName) {
      const info = SKILL_INSPECTOR[skillName];
      if (!info) return;

      skillButtons.forEach((btn) => {
        const isMatch = btn.getAttribute('data-skill') === skillName;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-pressed', String(isMatch));
      });

      inspectorBadge.textContent = info.group;
      inspectorLevel.textContent = info.level;
      inspectorTitle.textContent = skillName;
      inspectorSummary.textContent = info.summary;

      inspectorProjects.innerHTML = '';
      const related = PROJECTS.filter((p) => (info.relatedProjects || []).includes(p.id));

      if (related.length) {
        related.forEach((proj) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn btn-ghost';
          btn.textContent = `View: ${proj.title.split('—')[0].trim()} →`;
          btn.addEventListener('click', () => openProjectModal(proj, btn));
          inspectorProjects.appendChild(btn);
        });
      } else {
        const note = document.createElement('span');
        note.className = 'skill-level-tag';
        note.textContent = 'Applied in coursework & practice labs';
        inspectorProjects.appendChild(note);
      }
    }

    skillButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectSkill(btn.getAttribute('data-skill'));
      });
    });

    // Initialize inspector with Python selected
    selectSkill('Python');
  }

  /* ------------------------------------------------------------------------
     5. Theme, Mobile Drawer & Scroll-Spy
     ------------------------------------------------------------------------ */
  function initTheme() {
    if (!themeToggleBtn) return;
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  function initNavigation() {
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileDrawer);
      });
    }

    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-links .nav-link');

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     6. Centralized Link Hydration (projects.js -> DOM)
     ------------------------------------------------------------------------ */
  function initLinks() {
    document.querySelectorAll('[data-link]').forEach((anchor) => {
      const key = anchor.getAttribute('data-link');
      const configuredValue = SITE_LINKS[key];
      const domHref = anchor.getAttribute('href');

      if (configuredValue && !isPlaceholder(configuredValue)) {
        anchor.setAttribute('href', key === 'email' ? `mailto:${configuredValue}` : configuredValue);
      }

      anchor.addEventListener('click', (event) => {
        const currentHref = anchor.getAttribute('href') || '';
        const stripped = currentHref.replace(/^mailto:/, '');
        if (isPlaceholder(stripped)) {
          event.preventDefault();
          showToast(`Placeholder link: add your ${key} URL inside projects.js`);
        }
      });

      if (key === 'email' && domHref && !isPlaceholder(domHref.replace(/^mailto:/, ''))) {
        if (emailDisplay) emailDisplay.textContent = domHref.replace(/^mailto:/, '');
      }
    });

    if (emailDisplay && SITE_LINKS.email && !isPlaceholder(SITE_LINKS.email)) {
      emailDisplay.textContent = SITE_LINKS.email;
    }
  }

  /* ------------------------------------------------------------------------
     7. Projects Search, Filtering, Cards & Architecture Modal
     ------------------------------------------------------------------------ */
  function buildActionLinks(links = {}, variantClass = 'btn btn-ghost') {
    const entries = [
      { key: 'demo', label: 'Live Demo', icon: 'external' },
      { key: 'pitchDeck', label: 'Pitch Deck', icon: 'external' },
      { key: 'github', label: 'GitHub', icon: 'github' },
    ];

    const fragment = document.createDocumentFragment();

    entries.forEach(({ key, label, icon }) => {
      const url = links[key];
      if (!url) return;

      const anchor = document.createElement('a');
      anchor.className = variantClass;
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.appendChild(createIconSvg(icon));

      const span = document.createElement('span');
      span.textContent = label;
      anchor.appendChild(span);

      anchor.addEventListener('click', (event) => {
        if (isPlaceholder(url)) {
          event.preventDefault();
          showToast(`Replace ${url} with your live URL in projects.js`);
        }
      });

      fragment.appendChild(anchor);
    });

    return fragment;
  }

  function renderProjectFilters() {
    if (!projectFiltersEl) return;
    const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];
    projectFiltersEl.innerHTML = '';

    categories.forEach((category) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${category === activeCategory ? ' active' : ''}`;
      btn.textContent = category;
      btn.setAttribute('aria-pressed', String(category === activeCategory));

      btn.addEventListener('click', () => {
        activeCategory = category;
        renderProjectFilters();
        renderProjects();
      });

      projectFiltersEl.appendChild(btn);
    });
  }

  function renderProjects() {
    if (!projectsGrid) return;

    if (projectCountStat) {
      projectCountStat.textContent = String(PROJECTS.length);
      projectCountStat.setAttribute('data-count', String(PROJECTS.length));
    }

    const q = searchQuery.trim().toLowerCase();
    const filtered = PROJECTS.filter((project) => {
      const matchesCat = activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.category,
        project.description,
        ...(project.techStack || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    projectsGrid.innerHTML = '';

    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'glass-card projects-empty';
      empty.innerHTML = '<p>No projects matched your search filter.</p>';
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn-ghost';
      resetBtn.style.marginTop = '12px';
      resetBtn.textContent = 'Reset Filters';
      resetBtn.addEventListener('click', () => {
        activeCategory = 'All';
        searchQuery = '';
        if (projectSearchInput) projectSearchInput.value = '';
        renderProjectFilters();
        renderProjects();
      });
      empty.appendChild(resetBtn);
      projectsGrid.appendChild(empty);
      return;
    }

    filtered.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'glass-card spotlight-card tilt-card project-card reveal is-visible';

      const meta = document.createElement('div');
      meta.className = 'project-meta';

      const catBadge = document.createElement('span');
      catBadge.className = 'project-category';
      catBadge.textContent = project.category;

      const yearEl = document.createElement('span');
      yearEl.className = 'project-year';
      yearEl.textContent = project.status ? `${project.status} · ${project.year}` : project.year || '';

      meta.append(catBadge, yearEl);

      const title = document.createElement('h3');
      title.className = 'project-title';
      title.textContent = project.title;

      const desc = document.createElement('p');
      desc.className = 'project-desc';
      desc.textContent = project.description;

      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'project-tags';
      (project.techStack || []).forEach((tech) => {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.textContent = tech;
        tagsWrap.appendChild(tag);
      });

      const footer = document.createElement('div');
      footer.className = 'project-footer';

      const linksWrap = document.createElement('div');
      linksWrap.className = 'project-links';
      linksWrap.appendChild(buildActionLinks(project.links));

      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'project-details-btn';
      detailsBtn.innerHTML = 'Inspect <span aria-hidden="true">→</span>';
      detailsBtn.addEventListener('click', () => openProjectModal(project, detailsBtn));

      footer.append(linksWrap, detailsBtn);
      card.append(meta, title, desc, tagsWrap, footer);
      projectsGrid.appendChild(card);
    });

    attachInteractiveCardEffects(projectsGrid);
  }

  function switchModalTab(tabName) {
    modalTabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-modal-tab') === tabName;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });
    if (modalPanelOverview && modalPanelArch) {
      const showOverview = tabName === 'overview';
      modalPanelOverview.hidden = !showOverview;
      modalPanelArch.hidden = showOverview;
    }
  }

  function openProjectModal(project, triggerEl) {
    if (!modalBackdrop) return;
    lastFocusedTrigger = triggerEl || document.activeElement;

    modalCategory.textContent = project.category;
    if (modalStatus) modalStatus.textContent = project.status || project.year || '';
    modalTitle.textContent = project.title;
    modalDetails.textContent = project.details || project.description;

    modalHighlights.innerHTML = '';
    const highlights =
      project.highlights && project.highlights.length
        ? project.highlights
        : [project.description];
    highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    (project.techStack || []).forEach((tech) => {
      const tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.textContent = tech;
      modalTags.appendChild(tag);
    });

    // Populate System Architecture tab
    const arch = project.architecture || {};
    if (modalArchSummary) {
      modalArchSummary.textContent = arch.summary || 'Modular engineering pipeline.';
    }
    if (modalPipeline) {
      modalPipeline.innerHTML = '';
      (arch.pipeline || []).forEach((step) => {
        const node = document.createElement('div');
        node.className = 'arch-node';
        const stage = document.createElement('span');
        stage.className = 'arch-node-stage';
        stage.textContent = step.stage;
        const detail = document.createElement('p');
        detail.className = 'arch-node-detail';
        detail.textContent = step.detail;
        node.append(stage, detail);
        modalPipeline.appendChild(node);
      });
    }
    if (modalSpecs) {
      modalSpecs.innerHTML = '';
      (arch.specs || []).forEach((spec) => {
        const box = document.createElement('div');
        box.className = 'arch-spec-item';
        const lbl = document.createElement('span');
        lbl.className = 'arch-spec-label';
        lbl.textContent = spec.label;
        const val = document.createElement('span');
        val.className = 'arch-spec-value';
        val.textContent = spec.value;
        box.append(lbl, val);
        modalSpecs.appendChild(box);
      });
    }

    modalActions.innerHTML = '';
    modalActions.appendChild(buildActionLinks(project.links, 'btn btn-secondary'));

    switchModalTab('overview');
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains('open')) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function initModal() {
    if (!modalBackdrop) return;

    modalTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        switchModalTab(tab.getAttribute('data-modal-tab'));
      });
    });

    modalCloseBtn.addEventListener('click', closeProjectModal);
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) closeProjectModal();
    });

    if (projectSearchInput) {
      projectSearchInput.addEventListener('input', (event) => {
        searchQuery = event.target.value;
        renderProjects();
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function initCommandPalette() {
    if (!paletteBackdrop || !paletteInput || !paletteResults) return;

    const baseCommands = [
      { title: 'Go to About & Terminal', group: 'Navigate', run: () => document.getElementById('about').scrollIntoView() },
      { title: 'Go to Technical Skills', group: 'Navigate', run: () => document.getElementById('skills').scrollIntoView() },
      { title: 'Go to Featured Projects', group: 'Navigate', run: () => document.getElementById('projects').scrollIntoView() },
      { title: 'Go to Education Timeline', group: 'Navigate', run: () => document.getElementById('education').scrollIntoView() },
      { title: 'Go to Contact', group: 'Navigate', run: () => document.getElementById('contact').scrollIntoView() },
      ...PROJECTS.map((proj) => ({
        title: `Inspect: ${proj.title}`,
        group: 'Project',
        run: () => openProjectModal(proj, cmdPaletteTrigger),
      })),
      { title: 'Toggle Dark / Light Theme', group: 'Action', run: () => toggleTheme() },
      { title: 'Copy Email to Clipboard', group: 'Action', run: () => copyEmailToClipboard() },
      {
        title: 'Focus Interactive Terminal',
        group: 'Action',
        run: () => {
          document.getElementById('about').scrollIntoView();
          if (terminalInput) terminalInput.focus();
        },
      },
    ];

    function renderResults() {
      const q = paletteInput.value.trim().toLowerCase();
      filteredPaletteItems = baseCommands.filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      );
      paletteIndex = Math.min(paletteIndex, Math.max(0, filteredPaletteItems.length - 1));

      paletteResults.innerHTML = '';
      if (!filteredPaletteItems.length) {
        const li = document.createElement('li');
        li.className = 'palette-item';
        li.textContent = 'No matching commands found.';
        paletteResults.appendChild(li);
        return;
      }

      filteredPaletteItems.forEach((item, idx) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `palette-item${idx === paletteIndex ? ' selected' : ''}`;
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(idx === paletteIndex));

        const titleSpan = document.createElement('span');
        titleSpan.className = 'palette-item-title';
        titleSpan.textContent = item.title;

        const groupSpan = document.createElement('span');
        groupSpan.className = 'palette-item-group';
        groupSpan.textContent = item.group;

        btn.append(titleSpan, groupSpan);
        btn.addEventListener('click', () => {
          closePalette();
          item.run();
        });
        li.appendChild(btn);
        paletteResults.appendChild(li);
      });
    }

    function openPalette() {
      lastFocusedTrigger = document.activeElement;
      paletteInput.value = '';
      paletteIndex = 0;
      renderResults();
      paletteBackdrop.classList.add('open');
      paletteBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(() => paletteInput.focus(), 20);
    }

    function closePalette() {
      if (!paletteBackdrop.classList.contains('open')) return;
      paletteBackdrop.classList.remove('open');
      paletteBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    }

    if (cmdPaletteTrigger) {
      cmdPaletteTrigger.addEventListener('click', openPalette);
    }

    paletteBackdrop.addEventListener('click', (e) => {
      if (e.target === paletteBackdrop) closePalette();
    });

    paletteInput.addEventListener('input', () => {
      paletteIndex = 0;
      renderResults();
    });

    paletteInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filteredPaletteItems.length) {
          paletteIndex = (paletteIndex + 1) % filteredPaletteItems.length;
          renderResults();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filteredPaletteItems.length) {
          paletteIndex = (paletteIndex - 1 + filteredPaletteItems.length) % filteredPaletteItems.length;
          renderResults();
        }
      } else if (e.key === 'Enter' && filteredPaletteItems[paletteIndex]) {
        e.preventDefault();
        const chosen = filteredPaletteItems[paletteIndex];
        closePalette();
        chosen.run();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (paletteBackdrop.classList.contains('open')) {
          closePalette();
        } else {
          closeProjectModal();
          openPalette();
        }
      } else if (e.key === 'Escape') {
        closePalette();
        closeProjectModal();
        closeMobileDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact, Scroll-Reveal & Stat Counters
     ------------------------------------------------------------------------ */
  function initContact() {
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', copyEmailToClipboard);
    }
  }

  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initCountUpStats() {
    if (prefersReducedMotion) return;
    document.querySelectorAll('.count-up[data-count]').forEach((el) => {
      const target = Number.parseInt(el.getAttribute('data-count'), 10);
      if (Number.isNaN(target) || target <= 0) return;
      let current = 0;
      const stepTime = Math.max(60, Math.floor(500 / target));
      const timer = setInterval(() => {
        current++;
        el.textContent = String(current);
        if (current >= target) clearInterval(timer);
      }, stepTime);
    });
  }

  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Boot Application
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initAmbientCanvas();
    initTheme();
    initNavigation();
    initLinks();
    initTypingRole();
    initTerminal();
    initSkillsExplorer();
    renderProjectFilters();
    renderProjects();
    initModal();
    initCommandPalette();
    initContact();
    initScrollReveal();
    initCountUpStats();
    initFooterYear();
    attachInteractiveCardEffects(document);
  });
})();
