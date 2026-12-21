// Shared page behavior. Each page opts into its features with its body data-page value.
document.addEventListener('DOMContentLoaded', () => {
  const DATA = window.PORTFOLIO_DATA;
  const CURRENT_PAGE = document.body.dataset.page || 'home';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Keep banner image URLs and accessible descriptions in the shared data file.
  document.querySelectorAll('[data-portfolio-image]').forEach((image) => {
    const config = DATA.images[image.dataset.portfolioImage];
    if (!config) return;
    image.src = config.url;
    image.alt = config.alt;
  });

  // --------------------------------------------------------------------------
  // 1. INJECT SHARED HEADER, FOOTER & FLOATING BACK-TO-TOP BUTTON
  // --------------------------------------------------------------------------
  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    headerMount.innerHTML = `
      <header class="no-print sticky top-0 z-40 border-b backdrop-blur-md transition-colors" style="background-color: var(--bg); border-color: var(--border);">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="index.html" class="brand-link shrink-0" style="color: var(--text);">
            <img class="brand-mark" src="assets/images/favicon.svg" alt="" width="40" height="40" aria-hidden="true" />
            <span class="font-display font-bold text-base sm:text-lg tracking-wider">${DATA.profile.brand}</span>
          </a>

          <nav class="hidden xl:flex items-center gap-1" aria-label="Main">
            ${DATA.navItems.map((item) => {
              const active = item.id === CURRENT_PAGE;
              const showIcon = item.id === 'home' || item.id === 'cv';
              return `
                <a href="${item.href}" ${active ? 'aria-current="page"' : ''}
                   class="px-3 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                   style="${active ? 'background-color: var(--surface); color: var(--accent);' : 'color: var(--muted);'}">
                  ${showIcon ? `<i data-lucide="${item.icon}" class="w-3.5 h-3.5"></i>` : ''}
                  ${item.label}
                </a>
              `;
            }).join('')}
          </nav>

          <div class="flex items-center gap-2">
            <div class="relative" id="themeMenuWrap">
              <button type="button" id="themeBtn" aria-haspopup="true" aria-expanded="false"
                      class="px-3 py-1.5 rounded-lg border text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style="border-color: var(--border); background-color: var(--surface); color: var(--text);">
                <span id="themeBtnIcon" class="inline-flex items-center"></span>
                <span>Mode</span>
              </button>

              <div id="themeDropdown" class="hidden absolute right-0 mt-2 w-60 rounded-xl border p-2 shadow-xl z-50"
                   style="background-color: var(--surface); border-color: var(--border);">
                <button type="button" data-mode="light" class="theme-opt w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm cursor-pointer">
                  <span class="inline-flex items-center gap-2"><i data-lucide="sun" class="w-4 h-4"></i> Light</span>
                  <span class="theme-check hidden"><i data-lucide="check" class="w-3.5 h-3.5"></i></span>
                </button>
                <button type="button" data-mode="dark" class="theme-opt w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm cursor-pointer">
                  <span class="inline-flex items-center gap-2"><i data-lucide="moon" class="w-4 h-4"></i> Darkness</span>
                  <span class="theme-check hidden"><i data-lucide="check" class="w-3.5 h-3.5"></i></span>
                </button>
                <button type="button" data-mode="auto" class="theme-opt w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm cursor-pointer">
                  <span class="inline-flex items-center gap-2"><i data-lucide="clock" class="w-4 h-4"></i> Auto (Scheduled)</span>
                  <span class="theme-check hidden"><i data-lucide="check" class="w-3.5 h-3.5"></i></span>
                </button>

                <div id="scheduleBox" class="hidden mt-2 pt-2.5 px-2 pb-1 border-t space-y-2 text-xs" style="border-color: var(--border);">
                  <label class="flex items-center justify-between gap-2">
                    <span>Night starts</span>
                    <input type="time" id="nightStartInput" class="px-2 py-1 rounded border text-xs" style="background-color: var(--bg); border-color: var(--border); color: var(--text);" />
                  </label>
                  <label class="flex items-center justify-between gap-2">
                    <span>Night ends</span>
                    <input type="time" id="nightEndInput" class="px-2 py-1 rounded border text-xs" style="background-color: var(--bg); border-color: var(--border); color: var(--text);" />
                  </label>
                  <p class="text-[11px] leading-snug" style="color: var(--muted);">Switches automatically between these times.</p>
                </div>
              </div>
            </div>

            <button type="button" id="mobileMenuBtn" aria-label="Toggle menu" aria-expanded="false"
                    class="xl:hidden p-2 rounded-lg border cursor-pointer"
                    style="border-color: var(--border); background-color: var(--surface); color: var(--text);">
              <span id="mobileMenuIcon" class="inline-flex items-center"><i data-lucide="menu" class="w-5 h-5"></i></span>
            </button>
          </div>
        </div>

        <div id="mobileNavDrawer" class="hidden xl:hidden border-t px-4 py-3 space-y-1 page-enter" style="background-color: var(--bg); border-color: var(--border);">
          ${DATA.navItems.map((item) => {
            const active = item.id === CURRENT_PAGE;
            return `
              <a href="${item.href}" class="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium"
                 style="${active ? 'background-color: var(--surface); color: var(--accent);' : 'color: var(--muted);'}">
                <i data-lucide="${item.icon}" class="w-4 h-4"></i> ${item.label}
              </a>
            `;
          }).join('')}
        </div>
      </header>
    `;
  }

  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="no-print border-t py-6 text-center text-sm" style="border-color: var(--border); color: var(--muted);">
        <div class="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>&copy; ${new Date().getFullYear()} ${DATA.profile.name}. ${DATA.profile.location}.</span>
          <div class="flex items-center gap-4">
            <a href="cv.html" class="hover:underline">CV / PDF</a>
            <a href="projects.html" class="hover:underline">Projects</a>
            <a href="contact.html" class="hover:underline">Contact</a>
            <a href="${DATA.profile.githubUrl}" target="_blank" rel="noreferrer" class="hover:underline">GitHub</a>
          </div>
        </div>
      </footer>
      <button type="button" id="scrollTopBtn" aria-label="Back to top"
              class="no-print fixed bottom-6 right-6 z-40 p-3 rounded-full border shadow-lg transition-all duration-300 hover:scale-105 opacity-0 translate-y-4 pointer-events-none cursor-pointer"
              style="background-color: var(--accent); color: var(--accent-ink); border-color: var(--accent);">
        <i data-lucide="arrow-up" class="w-5 h-5"></i>
      </button>
    `;
  }

  // --------------------------------------------------------------------------
  // 2. WIRE UP THEME DROPDOWN, MOBILE MENU & BACK-TO-TOP BUTTON
  // --------------------------------------------------------------------------
  function syncThemeUI() {
    const { mode, schedule, dark } = applySavedTheme();
    const iconName = mode === 'auto' ? 'clock' : dark ? 'moon' : 'sun';
    const btnIcon = document.getElementById('themeBtnIcon');
    if (btnIcon) btnIcon.innerHTML = `<i data-lucide="${iconName}" class="w-4 h-4"></i>`;

    document.querySelectorAll('.theme-opt').forEach((btn) => {
      const selected = btn.dataset.mode === mode;
      btn.style.backgroundColor = selected ? 'var(--bg)' : 'transparent';
      btn.style.color = selected ? 'var(--accent)' : 'var(--text)';
      btn.style.fontWeight = selected ? '600' : '400';
      const checkEl = btn.querySelector('.theme-check');
      if (checkEl) checkEl.classList.toggle('hidden', !selected);
    });

    const schedBox = document.getElementById('scheduleBox');
    const fromEl = document.getElementById('nightStartInput');
    const toEl = document.getElementById('nightEndInput');
    if (schedBox) schedBox.classList.toggle('hidden', mode !== 'auto');
    if (fromEl) fromEl.value = schedule.from;
    if (toEl) toEl.value = schedule.to;
    if (window.lucide) lucide.createIcons();
  }

  const themeBtn = document.getElementById('themeBtn');
  const themeDropdown = document.getElementById('themeDropdown');
  const themeWrap = document.getElementById('themeMenuWrap');
  if (themeBtn && themeDropdown) {
    themeBtn.addEventListener('click', () => {
      const hidden = themeDropdown.classList.contains('hidden');
      themeDropdown.classList.toggle('hidden', !hidden);
      themeBtn.setAttribute('aria-expanded', String(hidden));
    });

    document.querySelectorAll('.theme-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        try { localStorage.setItem('jerry_theme_mode', btn.dataset.mode); } catch (e) {}
        syncThemeUI();
        if (btn.dataset.mode !== 'auto') {
          themeDropdown.classList.add('hidden');
          themeBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    const saveSched = () => {
      const from = document.getElementById('nightStartInput').value;
      const to = document.getElementById('nightEndInput').value;
      try { localStorage.setItem('jerry_theme_schedule', JSON.stringify({ from, to })); } catch (e) {}
      syncThemeUI();
    };
    document.getElementById('nightStartInput').addEventListener('change', saveSched);
    document.getElementById('nightEndInput').addEventListener('change', saveSched);
    setInterval(() => { if (getThemeSettings().mode === 'auto') syncThemeUI(); }, 60000);

    document.addEventListener('click', (e) => {
      if (themeWrap && !themeWrap.contains(e.target)) {
        themeDropdown.classList.add('hidden');
        themeBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const mobileIcon = document.getElementById('mobileMenuIcon');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('hidden');
      mobileDrawer.classList.toggle('hidden', open);
      mobileBtn.setAttribute('aria-expanded', String(!open));
      mobileIcon.innerHTML = `<i data-lucide="${open ? 'menu' : 'x'}" class="w-5 h-5"></i>`;
      if (window.lucide) lucide.createIcons();
    });
  }

  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      const show = window.scrollY > 320;
      scrollTopBtn.classList.toggle('opacity-100', show);
      scrollTopBtn.classList.toggle('translate-y-0', show);
      scrollTopBtn.classList.toggle('pointer-events-auto', show);
      scrollTopBtn.classList.toggle('opacity-0', !show);
      scrollTopBtn.classList.toggle('translate-y-4', !show);
      scrollTopBtn.classList.toggle('pointer-events-none', !show);
    }, { passive: true });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // --------------------------------------------------------------------------
  // 3. PAGE-SPECIFIC LOGIC (RUNS ONLY ON THE MATCHING .HTML PAGE)
  // --------------------------------------------------------------------------

  // HOME PAGE: Typewriter + Interactive Terminal + 6 Section Cards
  if (CURRENT_PAGE === 'home') {
    const typedEl = document.getElementById('typedRole');
    if (typedEl) {
      let r = 0, c = 0, del = false;
      function type() {
        const cur = DATA.profile.roles[r];
        typedEl.textContent = cur.slice(0, c);
        if (!del && c === cur.length) { del = true; return setTimeout(type, 1600); }
        if (del && c === 0) { del = false; r = (r + 1) % DATA.profile.roles.length; }
        c += del ? -1 : 1;
        setTimeout(type, del ? 32 : 60);
      }
      type();
    }

    const outEl = document.getElementById('termOutput');
    const formEl = document.getElementById('termForm');
    const inEl = document.getElementById('termInput');
    if (outEl && formEl && inEl) {
      const lines = [
        'Welcome to jerry@takoradi. Type "help" to begin.',
        'Tip: try "whoami", "skills", "goto cv", or "goto projects".'
      ];
      const paint = () => {
        outEl.innerHTML = lines.map((l) =>
          `<div class="leading-relaxed" style="color: ${l.startsWith('$ ') ? '#3B82F6' : '#d7e7ec'};">${escapeHtml(l)}</div>`
        ).join('');
        outEl.scrollTop = outEl.scrollHeight;
      };
      paint();

      formEl.addEventListener('submit', (e) => {
        e.preventDefault();
        const raw = inEl.value.trim();
        if (!raw) return;
        const v = raw.toLowerCase();
        inEl.value = '';
        if (v === 'clear') { lines.length = 0; paint(); return; }

        const cmds = {
          help: 'Commands: whoami, skills, contact, ping, projects, cv, goto <page>, clear',
          whoami: 'Jerry Ayie Ayayee. IT infrastructure and web engineer, Takoradi, Ghana.',
          skills: 'AWS (EC2, VPC, IAM, S3, Systems Manager), networking (Cat 6e/T568B, WAPs, CCNA), Windows & Ubuntu, HTML/CSS/JS, Excel automation.',
          contact: 'Email: jerryayayee@gmail.com | Tel: +233 53 491 9498 | WhatsApp on Contact page.',
          ping: 'Reply from jerry: time<1ms. Always online for good ideas.',
          projects: 'Vessel report automation, School SBA system, School website, Automated Accounting & Attendance workbooks, Wireless backup, Cat 6e cabling, AWS labs, PhishShield.'
        };

        if (v === 'cv') {
          lines.push(`$ ${raw}`, 'Opening cv.html...');
          paint();
          setTimeout(() => { window.location.href = 'cv.html'; }, 250);
          return;
        }
        if (v.startsWith('goto ')) {
          const target = v.replace('goto ', '').trim();
          const match = DATA.navItems.find((n) => n.id === target);
          if (match) {
            lines.push(`$ ${raw}`, `Opening ${match.href}...`);
            paint();
            setTimeout(() => { window.location.href = match.href; }, 250);
            return;
          }
          lines.push(`$ ${raw}`, `Unknown page "${target}".`);
          paint();
          return;
        }
        lines.push(`$ ${raw}`, cmds[v] || `command not found: ${v} (type "help")`);
        paint();
      });
    }
  }

  // SKILLS PAGE: Populate 4 Skill Cards
  if (CURRENT_PAGE === 'skills') {
    const grid = document.getElementById('skillsGrid');
    if (grid) {
      grid.innerHTML = DATA.skills.map((g) => `
        <article class="rounded-2xl border overflow-hidden" style="border-color: var(--border); background-color: var(--surface);">
          <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.imageAlt)}" loading="lazy" decoding="async" class="w-full h-44 sm:h-48 object-cover" />
          <div class="p-6 sm:p-7 space-y-4">
            <div class="flex items-center gap-3">
              <div class="p-2.5 rounded-xl" style="background-color: var(--accent-soft); color: var(--accent);">
                <i data-lucide="${g.icon}" class="w-6 h-6"></i>
              </div>
              <h2 class="font-heading text-xl font-bold">${g.title}</h2>
            </div>
            <p class="text-sm leading-relaxed" style="color: var(--muted);">${g.summary}</p>
            <div class="flex flex-wrap gap-2 pt-1">
              ${g.items.map((item) => `<span class="px-3 py-1.5 rounded-lg text-xs font-medium border" style="background-color: var(--bg); border-color: var(--border); color: var(--text);">${item}</span>`).join('')}
            </div>
          </div>
        </article>
      `).join('');
    }
  }

  // EXPERIENCE PAGE: Populate Vertical Timeline
  if (CURRENT_PAGE === 'experience') {
    const list = document.getElementById('timelineList');
    if (list) {
      list.innerHTML = DATA.timeline.map((item) => `
        <li class="relative">
          <span class="absolute -left-[35px] top-1.5 w-3.5 h-3.5 rounded-full" style="background-color: var(--accent); box-shadow: 0 0 0 4px var(--bg);"></span>
          <div class="rounded-2xl border p-6 space-y-2.5" style="border-color: var(--border); background-color: var(--surface);">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full" style="background-color: var(--accent-soft); color: var(--accent);">
                <i data-lucide="${item.kind === 'education' ? 'graduation-cap' : 'briefcase'}" class="w-3.5 h-3.5"></i>
                ${item.kind === 'education' ? 'Education' : 'Experience'}
              </span>
              <span class="text-xs font-medium" style="color: var(--muted);">${item.period}</span>
            </div>
            <h2 class="font-heading text-xl font-bold">${item.title}</h2>
            <div class="text-sm font-medium" style="color: var(--accent);">${item.org} &bull; <span style="color: var(--muted);">${item.location}</span></div>
            <p class="text-sm leading-relaxed pt-1" style="color: var(--muted);">${item.description}</p>
          </div>
        </li>
      `).join('');
    }
  }

  // PROJECTS PAGE: Populate Projects + Filter Chips + PhishShield Modal
  if (CURRENT_PAGE === 'projects') {
    let activeFilter = 'all';
    const grid = document.getElementById('projectsGrid');
    const modal = document.getElementById('phishModal');

    function analyzeUrl(raw) {
      const input = raw.trim();
      if (!input) return { error: 'Please enter a URL to inspect.' };
      const normalized = /^https?:\/\//i.test(input) ? input : 'http://' + input;
      let parsed;
      try { parsed = new URL(normalized); } catch { return { error: 'Invalid URL format. Example: https://example.com' }; }

      const findings = [];
      let score = 0;
      if (parsed.protocol !== 'https:') { score += 25; findings.push({ sev: 'high', text: 'Uses plain HTTP instead of encrypted HTTPS.' }); }
      else findings.push({ sev: 'safe', text: 'Uses HTTPS for encrypted transport.' });
      if (/^(\d{1,3}\.){3}\d{1,3}$/.test(parsed.hostname)) { score += 35; findings.push({ sev: 'high', text: 'Hostname is a raw IP address instead of a domain.' }); }
      if (input.includes('@')) { score += 30; findings.push({ sev: 'high', text: 'Contains "@" obfuscation character.' }); }
      if (input.length > 75) { score += 15; findings.push({ sev: 'medium', text: `Long URL (${input.length} chars) may hide parameters.` }); }
      const kw = ['login', 'verify', 'update', 'secure', 'account', 'banking', 'confirm', 'paypal'];
      const hit = kw.filter((k) => (parsed.hostname + parsed.pathname).toLowerCase().includes(k));
      if (hit.length) { score += Math.min(30, hit.length * 12); findings.push({ sev: 'medium', text: `Suspicious keyword(s): ${hit.join(', ')}.` }); }
      score = Math.min(100, score);
      const verdict = score >= 45 ? 'Phishing' : score >= 20 ? 'Suspicious' : 'Safe';
      if (findings.length === 1 && findings[0].sev === 'safe') findings.push({ sev: 'safe', text: 'No common URL obfuscation or phishing keywords detected.' });
      return { verdict, score, findings };
    }

    function runPhishScan(url) {
      const box = document.getElementById('phishResultBox');
      const res = analyzeUrl(url);
      if (res.error) { box.innerHTML = `<p class="text-sm text-rose-400">${escapeHtml(res.error)}</p>`; return; }
      const cls = res.verdict === 'Phishing' ? 'border-rose-500/40 bg-rose-500/10' : res.verdict === 'Suspicious' ? 'border-amber-500/40 bg-amber-500/10' : 'border-emerald-500/40 bg-emerald-500/10';
      const ic = res.verdict === 'Safe' ? 'shield-check' : 'shield-alert';
      const icClr = res.verdict === 'Safe' ? 'text-emerald-500' : res.verdict === 'Phishing' ? 'text-rose-500' : 'text-amber-500';
      box.innerHTML = `
        <div class="p-4 rounded-xl border space-y-3 ${cls}">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 font-bold text-lg"><i data-lucide="${ic}" class="w-6 h-6 ${icClr}"></i><span>${res.verdict}</span></div>
            <span class="font-mono font-bold text-base">Risk: ${res.score}/100</span>
          </div>
          <ul class="space-y-1.5 text-sm">
            ${res.findings.map((f) => `<li class="flex items-start gap-2"><span class="mt-1.5 w-2 h-2 rounded-full shrink-0 ${f.sev === 'high' ? 'bg-rose-500' : f.sev === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'}"></span><span>${escapeHtml(f.text)}</span></li>`).join('')}
          </ul>
        </div>`;
      if (window.lucide) lucide.createIcons();
    }

    function renderProjects() {
      const visible = activeFilter === 'all' ? DATA.projects : DATA.projects.filter((p) => p.category === activeFilter);
      grid.innerHTML = visible.map((p) => `
        <article class="rounded-2xl border overflow-hidden flex flex-col" style="border-color: var(--border); background-color: var(--surface);">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" decoding="async" class="w-full h-44 sm:h-48 object-cover" />
          <div class="p-6 flex flex-col justify-between space-y-5 flex-1">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded-full text-xs font-semibold" style="background-color: var(--accent-soft); color: var(--accent);">${p.categoryLabel}</span>
                ${p.hasDemo ? '<span class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500"><i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Interactive Demo</span>' : ''}
              </div>
              <h2 class="font-heading text-xl font-bold">${p.title}</h2>
              <p class="text-sm leading-relaxed" style="color: var(--muted);">${p.summary}</p>
              <p class="text-xs italic pl-3 border-l-2" style="border-color: var(--accent); color: var(--muted);">${p.impact}</p>
            </div>
            <div class="space-y-4 pt-3 border-t" style="border-color: var(--border);">
              <div class="flex flex-wrap gap-1.5">
                ${p.tags.map((t) => `<span class="px-2.5 py-1 rounded-md text-xs font-mono" style="background-color: var(--bg); color: var(--muted);">${t}</span>`).join('')}
              </div>
              ${p.hasDemo ? '<button type="button" id="openPhishDemoBtn" class="px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer" style="background-color: var(--accent); color: var(--accent-ink);"><i data-lucide="shield" class="w-3.5 h-3.5"></i> Try PhishShield Demo</button>' : ''}
            </div>
          </div>
        </article>
      `).join('');
      if (window.lucide) lucide.createIcons();

      const openBtn = document.getElementById('openPhishDemoBtn');
      if (openBtn && modal) {
        openBtn.addEventListener('click', () => {
          modal.classList.remove('hidden');
          runPhishScan(document.getElementById('phishUrlInput').value);
        });
      }
    }

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach((b) => {
          const on = b.dataset.filter === activeFilter;
          b.style.backgroundColor = on ? 'var(--accent)' : 'var(--surface)';
          b.style.color = on ? 'var(--accent-ink)' : 'var(--text)';
          b.style.borderColor = on ? 'var(--accent)' : 'var(--border)';
        });
        renderProjects();
      });
    });

    if (modal) {
      document.getElementById('closePhishModalBtn').addEventListener('click', () => modal.classList.add('hidden'));
      document.getElementById('phishForm').addEventListener('submit', (e) => {
        e.preventDefault();
        runPhishScan(document.getElementById('phishUrlInput').value);
      });
    }
    renderProjects();
  }

  // NOTES PAGE: Populate Lab Notes
  if (CURRENT_PAGE === 'notes') {
    const list = document.getElementById('notesList');
    if (list) {
      list.innerHTML = DATA.notes.map((n) => `
        <article class="rounded-2xl border overflow-hidden" style="border-color: var(--border); background-color: var(--surface);">
          ${n.image ? `<img src="${escapeHtml(n.image)}" alt="${escapeHtml(n.imageAlt)}" loading="lazy" decoding="async" class="w-full h-48 sm:h-56 object-cover" />` : ''}
          <div class="p-6 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-semibold uppercase tracking-wider" style="color: var(--accent);">${n.topic}</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-medium" style="background-color: var(--bg); color: var(--muted);">${n.status}</span>
            </div>
            <h2 class="font-heading text-lg font-bold">${n.title}</h2>
            <p class="text-sm leading-relaxed" style="color: var(--muted);">${n.summary}</p>
            ${n.body ? `<div class="space-y-3 border-t pt-4" style="border-color: var(--border);">${n.body.map((paragraph) => `<p class="text-sm leading-relaxed" style="color: var(--muted);">${escapeHtml(paragraph)}</p>`).join('')}</div>` : ''}
          </div>
        </article>
      `).join('');
    }
  }

  // CV PAGE: Populate A4 Sheet + Print/Download Buttons
  if (CURRENT_PAGE === 'cv') {
    const sheet = document.getElementById('cvSheet');
    const accent = '#2563EB';
    if (sheet) {
      sheet.innerHTML = `
        <header class="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold tracking-wider text-slate-900">JERRY AYIE AYAYEE</h2>
            <p class="text-sm sm:text-base font-semibold mt-1" style="color: ${accent};">${DATA.profile.title}</p>
          </div>
          <div class="flex items-start gap-3 sm:justify-end">
            <img src="${escapeHtml(DATA.images.about.url)}" alt="${escapeHtml(DATA.images.about.alt)}" class="w-14 h-14 object-cover rounded-lg border border-slate-200" />
            <div class="text-xs sm:text-sm text-slate-600 space-y-1 sm:text-right">
              <div>${DATA.profile.location}</div>
              <div>${DATA.profile.email} &bull; ${DATA.profile.phone}</div>
              <div>github.com/jerrybills22</div>
            </div>
          </div>
        </header>
        <section class="space-y-1.5">
          <h3 class="text-xs font-bold uppercase tracking-widest border-b border-slate-200 pb-1" style="color: ${accent};">Professional Summary</h3>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">IT Infrastructure &amp; Web Engineer with hands-on experience in technical support, structured network cabling, systems administration, and front-end web development. Bachelor of Information Technology graduate (GCTU) actively pursuing AWS Cloud Administrator certification.</p>
        </section>
        <section class="space-y-2">
          <h3 class="text-xs font-bold uppercase tracking-widest border-b border-slate-200 pb-1" style="color: ${accent};">Technical Skills</h3>
          <div class="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-700">
            ${DATA.skills.map((g) => `<div><strong class="text-slate-900">${g.title}:</strong> ${g.items.join(', ')}</div>`).join('')}
          </div>
        </section>
        <section class="space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-widest border-b border-slate-200 pb-1" style="color: ${accent};">Work Experience</h3>
          <div class="space-y-4">
            ${DATA.timeline.filter((t) => t.kind === 'experience').map((e) => `
              <div class="space-y-1">
                <div class="flex flex-wrap items-baseline justify-between gap-2"><h4 class="font-bold text-sm text-slate-900">${e.title}</h4><span class="text-xs font-medium text-slate-500">${e.period}</span></div>
                <div class="text-xs font-semibold" style="color: ${accent};">${e.org} — <span class="text-slate-500 font-normal">${e.location}</span></div>
                <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${e.description}</p>
              </div>
            `).join('')}
          </div>
        </section>
        <section class="space-y-2.5">
          <h3 class="text-xs font-bold uppercase tracking-widest border-b border-slate-200 pb-1" style="color: ${accent};">Key Projects</h3>
          <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5">
            ${DATA.projects.map((p) => `<li><strong class="text-slate-900">${p.title}</strong> (${p.categoryLabel}): ${p.summary}</li>`).join('')}
          </ul>
        </section>
        <div class="grid sm:grid-cols-2 gap-6 pt-1">
          <section class="space-y-2.5">
            <h3 class="text-xs font-bold uppercase tracking-widest border-b border-slate-200 pb-1" style="color: ${accent};">Education</h3>
            ${DATA.timeline.filter((t) => t.kind === 'education').map((e) => `<div class="space-y-0.5"><div class="font-bold text-xs sm:text-sm text-slate-900">${e.title}</div><div class="text-xs text-slate-600">${e.org} (${e.period})</div></div>`).join('')}
          </section>
          <section class="space-y-2.5">
            <h3 class="text-xs font-bold uppercase tracking-widest border-b border-slate-200 pb-1" style="color: ${accent};">Certifications &amp; Workshops</h3>
            <ul class="space-y-1 text-xs text-slate-700 list-disc pl-4">${DATA.workshops.map((w) => `<li>${w}</li>`).join('')}</ul>
          </section>
        </div>
        <section class="pt-2 border-t border-slate-200 text-xs text-slate-600 flex flex-wrap justify-between gap-2">
          <div><strong class="text-slate-800">Languages:</strong> ${DATA.languages.join(', ')}</div>
          <div><strong class="text-slate-800">Interests:</strong> ${DATA.hobbies.slice(0, 6).join(', ')}</div>
        </section>
      `;
    }
    const printBtn = document.getElementById('printCvBtn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
  }

  // CONTACT PAGE: Copy Buttons + Form Validation
  if (CURRENT_PAGE === 'contact') {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.copy);
        btn.innerHTML = '<i data-lucide="check" class="w-4 h-4 text-emerald-500"></i>';
        if (window.lucide) lucide.createIcons();
        setTimeout(() => {
          btn.innerHTML = '<i data-lucide="copy" class="w-4 h-4 opacity-70"></i>';
          if (window.lucide) lucide.createIcons();
        }, 2000);
      });
    });

    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const msg = document.getElementById('contactMsg').value.trim();
        const status = document.getElementById('contactStatus');
        status.className = 'p-3.5 rounded-xl text-sm border';
        if (!name || !email.includes('@') || !msg) {
          status.classList.add('bg-rose-500/10', 'border-rose-500/40', 'text-rose-400');
          status.textContent = 'Please fill in your name, a valid email address, and your message.';
          return;
        }
        status.classList.add('bg-emerald-500/10', 'border-emerald-500/40', 'text-emerald-500');
        status.textContent = `Thank you, ${name}. This static form cannot send messages yet. Please email ${DATA.profile.email} directly.`;
      });
    }
  }

  // Final initialization
  syncThemeUI();
  if (window.lucide) lucide.createIcons();
});
