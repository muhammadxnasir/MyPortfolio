document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const progressBar = document.getElementById('scroll-progress');
  const cursorGlow = document.getElementById('cursor-glow');
  const themeBtn = document.getElementById('theme-btn');
  const burgerBtn = document.getElementById('burger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navItems = document.querySelectorAll('.nav-item');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const projCards = document.querySelectorAll('.proj-card');
  const copyBtn = document.getElementById('copy-btn');
  const copyLabel = document.getElementById('copy-label');

  // 1. Scroll Progress Bar
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  });

  // 2. Cursor Spotlight Glow
  if (cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  // 3. Dark / Light Theme Switcher
  const storedTheme = localStorage.getItem('mn-portfolio-theme');
  if (storedTheme) root.setAttribute('data-theme', storedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('mn-portfolio-theme', next);
    });
  }

  // 4. Mobile Nav Drawer
  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      burgerBtn.setAttribute('aria-expanded', String(open));
    });

    navItems.forEach((item) => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('open');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 5. ScrollSpy Active Nav Highlight
  const sections = document.querySelectorAll('main section[id]');
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navItems.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sections.forEach((sec) => spy.observe(sec));

  // 6. Project Category Filtering
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const cat = btn.dataset.cat;

      projCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 7. Interactive Project Architecture Modal
  const archData = {
    p1: {
      title: 'Internship Application Tracking System',
      desc: 'Three-tier desktop-to-database workflow separating UI presentation, REST API routing, and transactional SQL Server storage.',
      flow: '[C# .NET WinForms UI] <--> [Python Flask REST API] <--> [SQL Server: Stored Procs + Triggers + Views]'
    },
    p2: {
      title: 'Dynamic Multi-Processor Job Scheduling System',
      desc: 'Real-time C++ scheduling engine balancing profit-deadline maximization with earliest-available processor allocation.',
      flow: '[Incoming Job Stream] --> [Max Heap: Profit/Deadline Priority] --> [Min Heap: Earliest Free Processor]'
    },
    p3: {
      title: 'Assembly Language Text Editor',
      desc: 'Direct hardware-level keyboard interrupt handling and video memory text buffer manipulation in 16-bit 8086 Assembly.',
      flow: '[INT 16h Keyboard Scan] --> [8086 Text Buffer & Cursor Control] --> [INT 10h / Video Output]'
    }
  };

  const modal = document.getElementById('arch-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalFlow = document.getElementById('modal-flow');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.arch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = archData[btn.dataset.project];
      if (!info || !modal) return;
      modalTitle.textContent = info.title;
      modalDesc.textContent = info.desc;
      modalFlow.textContent = info.flow;
      modal.hidden = false;
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => { modal.hidden = true; });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  }

  // 8. One-Click Email Copy
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.email);
        copyLabel.textContent = 'Copied to Clipboard!';
        setTimeout(() => { copyLabel.textContent = 'Copy Email'; }, 2200);
      } catch {
        copyLabel.textContent = 'Copy Failed';
      }
    });
  }

  // 9. Reveal on Scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => revealObs.observe(el));
});
