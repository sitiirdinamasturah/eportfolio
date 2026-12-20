/**
 * ============================================================
 * IRDINA MASTURAH — E-PORTFOLIO INTERACTIONS
 * CSA30203 Special Topics in Computer Network Security
 * ------------------------------------------------------------
 * This file powers all interactive features:
 *  - Sticky nav + mobile menu
 *  - Active nav link on scroll (scroll spy)
 *  - Hero status badge toggle
 *  - Career pathway tabs
 *  - FYP architecture hotspot panel
 *  - Animated skill bars (on scroll)
 *  - Filterable competency table
 *  - Interactive development timeline
 *  - Evidence lightbox modal (image + YouTube)
 *  - Back-to-top smooth scroll
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ----------------------------------------------------------
   * 1. STICKY HEADER + MOBILE NAV
   * ---------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));

  // Add a subtle shadow when the page is scrolled
  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close the mobile menu when a nav link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });

    // Close menu when clicking outside the header
    document.addEventListener('click', (e) => {
      const isOpen = navMenu.classList.contains('is-open');
      if (!isOpen) return;
      if (!header.contains(e.target)) {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      }
    });

    // Reset menu state if resized back to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ----------------------------------------------------------
   * 2. SCROLL SPY (active nav link)
   * ---------------------------------------------------------- */
  const sections = Array.from(document.querySelectorAll('section[id]'));

  function updateActiveLink() {
    const offset = 140; // accounts for sticky header height
    let currentId = '';

    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.getAttribute('id');
      }
    });

    // If we're near the very bottom, highlight the last section (Evidence)
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
      const last = sections[sections.length - 1];
      if (last) currentId = last.id;
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isMatch = href === `#${currentId}`;
      link.classList.toggle('active', isMatch);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  window.addEventListener('load', updateActiveLink);
  updateActiveLink();

  /* ----------------------------------------------------------
   * 3. HERO STATUS BADGE TOGGLE
   * ---------------------------------------------------------- */
  const badges = Array.from(document.querySelectorAll('.status-badge'));
  const badgeNoteText = document.getElementById('badge-note-text');

  // Messages shown when a badge is selected
  const badgeMessages = {
    intern:
      'Currently seeking an internship placement for 2026/2027 — ready to learn, contribute, and grow in IoT & network security!',
    goal:
      'My long-term goal: to become an IoT Security Engineer who builds smart systems that are secure, privacy-aware, and trustworthy.'
  };

  badges.forEach((badge) => {
    badge.addEventListener('click', () => {
      // Toggle the clicked badge (allow one active at a time for clarity)
      badges.forEach((b) => {
        const isClicked = b === badge;
        b.classList.toggle('is-active', isClicked);
        b.setAttribute('aria-pressed', String(isClicked));
      });

      const key = badge.dataset.badge;
      if (badgeNoteText && badgeMessages[key]) {
        badgeNoteText.textContent = badgeMessages[key];
      }
    });
  });

  /* ----------------------------------------------------------
   * 4. CAREER PATHWAY TABS
   * ---------------------------------------------------------- */
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn[data-tab]'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel[data-panel]'));

  function activateTab(tabId, { focusTab = false } = {}) {
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.tab === String(tabId);
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive && focusTab) btn.focus();
    });

    tabPanels.forEach((panel) => {
      const isActive = panel.dataset.panel === String(tabId);
      panel.classList.toggle('is-active', isActive);
      panel.hidden = !isActive;
    });
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tab);
    });

    // Keyboard support (Left/Right arrows) for accessibility
    btn.addEventListener('keydown', (e) => {
      let newIndex = null;
      if (e.key === 'ArrowRight') newIndex = (index + 1) % tabButtons.length;
      if (e.key === 'ArrowLeft') newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      if (e.key === 'Home') newIndex = 0;
      if (e.key === 'End') newIndex = tabButtons.length - 1;

      if (newIndex !== null) {
        e.preventDefault();
        activateTab(tabButtons[newIndex].dataset.tab, { focusTab: true });
      }
    });
  });

  /* ----------------------------------------------------------
   * 5. FYP ARCHITECTURE HOTSPOT / NODE DETAILS
   * ---------------------------------------------------------- */
  const archNodes = Array.from(document.querySelectorAll('.arch-node[data-node]'));
  const archIcon = document.getElementById('arch-icon');
  const archTitle = document.getElementById('arch-title');
  const archRisk = document.getElementById('arch-risk');
  const archProtect = document.getElementById('arch-protect');
  const archTags = document.getElementById('arch-tags');

  // Content for each architecture node
  const archData = {
    device: {
      icon: '📷',
      title: 'ESP32-CAM & NodeMCU (Device & Firmware Security)',
      risk:
        'Physical tampering, hardcoded Wi-Fi credentials in firmware, unpatched firmware bugs, unauthorized firmware uploads, and exposed debug ports. A compromised camera node could leak images or be used as an entry point into the wider network.',
      protect:
        'Disable unused ports, avoid hardcoding secrets, use secure boot/firmware verification where possible, apply signed OTA updates, enforce strong device credentials, and isolate IoT devices on a separate network segment.',
      tags: ['Secure Boot', 'OTA Updates', 'Hardening']
    },
    network: {
      icon: '📡',
      title: 'Network Layer (Secure Communication)',
      risk:
        'Data transmitted in plaintext can be intercepted (sniffing) or modified (man-in-the-middle). Weak Wi-Fi security, open ports, and unencrypted MQTT/HTTP traffic expose attendance data and camera streams to eavesdropping.',
      protect:
        'Use HTTPS/TLS for web traffic and MQTT over TLS for device messaging. Configure strong Wi-Fi encryption (WPA2/WPA3), use certificates where feasible, and apply network segmentation so IoT devices are isolated from other networks.',
      tags: ['HTTPS / TLS', 'MQTT over TLS', 'WPA2/WPA3', 'Segmentation']
    },
    dashboard: {
      icon: '🖥️',
      title: 'Laravel Dashboard (Web App & API Security)',
      risk:
        'Broken authentication, insecure direct object references, SQL injection, XSS, missing access control, and exposed API endpoints could allow attackers to view or manipulate sensitive attendance and child records.',
      protect:
        'Implement role-based access control (RBAC), validate and sanitise inputs, enforce CSRF protection, use secure session handling, hash passwords properly, and follow OWASP Top 10 / API security best practices.',
      tags: ['RBAC', 'OWASP Top 10', 'Input Validation', 'Secure Sessions']
    },
    telegram: {
      icon: '🤖',
      title: 'Telegram Bot API (Cloud Integration & Data Privacy)',
      risk:
        'Leaked bot tokens (e.g., hardcoded in source code) can let attackers control the bot, send fake alerts, or access messages. Unauthorised users could also receive sensitive child safety notifications.',
      protect:
        'Store the Telegram Bot token in a .env file (never hardcode), restrict who can interact with the bot (authorised chat IDs), use HTTPS for API calls, and apply PDPA-aware data minimisation for notifications containing children\'s data.',
      tags: ['.env Secrets', 'HTTPS API', 'Access Control', 'PDPA Awareness']
    },
    privacy: {
      icon: '🧒🔒',
      title: 'Data Privacy & Protection (Children’s Data)',
      risk:
        'The system handles sensitive children\'s facial recognition data and attendance records. Leaks or misuse could harm children, breach parents\' trust, and violate PDPA obligations. Risks include over-collection, unauthorized access, weak retention controls, and unclear consent.',
      protect:
        'Apply data minimisation (collect only what is needed), obtain clear guardian consent, restrict access by role, encrypt data at rest and in transit, define retention/deletion rules, mask or pseudonymise identifiers where possible, and document PDPA-aware handling in the FYP report.',
      tags: ['PDPA Compliance', 'Data Minimisation', 'Consent', 'Encryption at Rest']
    }
  };

  function renderArchNode(key) {
    const data = archData[key];
    if (!data) return;

    // Update active button state
    archNodes.forEach((node) => {
      const isActive = node.dataset.node === key;
      node.classList.toggle('is-active', isActive);
      node.setAttribute('aria-pressed', String(isActive));
    });

    // Update detail panel content
    if (archIcon) archIcon.textContent = data.icon;
    if (archTitle) archTitle.textContent = data.title;
    if (archRisk) archRisk.textContent = data.risk;
    if (archProtect) archProtect.textContent = data.protect;

    if (archTags) {
      archTags.innerHTML = '';
      data.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'mini-tag';
        span.textContent = tag;
        archTags.appendChild(span);
      });
    }
  }

  archNodes.forEach((node) => {
    node.addEventListener('click', () => {
      renderArchNode(node.dataset.node);
    });
  });
  /* ----------------------------------------------------------
   * 6. ANIMATED SKILL BARS (trigger on scroll into view)
   * ---------------------------------------------------------- */
  const bars = Array.from(document.querySelectorAll('.bar'));
  let barsAnimated = false;

  function animateSkillBars() {
    if (barsAnimated) return;
    barsAnimated = true;
    bars.forEach((bar) => {
      const level = Number(bar.dataset.level) || 0;
      const fill = bar.querySelector('.bar__fill');
      const value = bar.querySelector('.bar__value');
      if (fill) fill.style.width = `${level}%`;

      // Animate the number from 0 up to the target level
      if (value) {
        let start = null;
        const duration = 1100;
        function countUp(timestamp) {
          if (!start) start = timestamp;
          const elapsed = timestamp - start;
          const progress = Math.min(elapsed / duration, 1);
          // easeOutCubic for a soft finish
          const eased = 1 - Math.pow(1 - progress, 3);
          value.textContent = `${Math.round(level * eased)}%`;
          if (progress < 1) requestAnimationFrame(countUp);
        }
        requestAnimationFrame(countUp);
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const barObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateSkillBars();
          observer.disconnect();
        });
      },
      { threshold: 0.25 }
    );

    const skillBarsSection = document.querySelector('.skill-bars');
    if (skillBarsSection) barObserver.observe(skillBarsSection);
  } else {
    // Fallback for older browsers: animate immediately
    animateSkillBars();
  }

  /* ----------------------------------------------------------
   * 7. FILTERABLE COMPETENCY TABLE
   * ---------------------------------------------------------- */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const tableRows = Array.from(document.querySelectorAll('#comp-table tbody tr[data-category]'));
  const tableCount = document.getElementById('table-count');

  function applyFilter(filter) {
    let visible = 0;

    tableRows.forEach((row) => {
      const category = row.dataset.category;
      const show = filter === 'all' || category === filter;
      row.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });

    if (tableCount) tableCount.textContent = String(visible);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      applyFilter(btn.dataset.filter);
    });
  });

  /* ----------------------------------------------------------
   * 8. INTERACTIVE DEVELOPMENT TIMELINE
   *    - Expand/collapse details
   *    - Check off milestones
   * ---------------------------------------------------------- */
  const timelineToggles = Array.from(document.querySelectorAll('.timeline-toggle[data-toggle]'));
  const timelineMarkers = Array.from(document.querySelectorAll('.timeline-marker[data-step]'));

  timelineToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = btn.dataset.toggle;
      const body = document.getElementById(`plan-body-${step}`);
      if (!body) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;

      btn.setAttribute('aria-expanded', String(nextState));
      body.classList.toggle('is-collapsed', !nextState);

      const textEl = btn.querySelector('.timeline-toggle__text');
      if (textEl) textEl.textContent = nextState ? 'Hide' : 'Show';
    });
  });

  timelineMarkers.forEach((marker) => {
    marker.addEventListener('click', () => {
      const step = marker.dataset.step;
      const item = marker.closest('.timeline-item');
      if (!item) return;

      const isDone = marker.classList.toggle('is-done');
      item.classList.toggle('is-done', isDone);
      marker.setAttribute('aria-label', isDone ? `Mark step ${step} as not done` : `Mark step ${step} as done`);
    });
  });

  /* ----------------------------------------------------------
   * 9. EVIDENCE LIGHTBOX MODAL
   *    - Image preview (with fallback)
   *    - YouTube embed preview
   * ---------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxContent = document.getElementById('lightbox-content');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let lastFocusedElement = null;

  function openLightbox(card) {
    if (!lightbox || !card) return;

    const type = card.dataset.lightbox;
    const title = card.dataset.title || 'Evidence Preview';
    const caption = card.dataset.caption || '';

    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCaption) lightboxCaption.textContent = caption;

    // Clear previous content (important: removes any old iframe)
    if (lightboxContent) lightboxContent.innerHTML = '';

    if (type === 'video') {
      const videoUrl = card.dataset.video;
      const wrap = document.createElement('div');
      wrap.className = 'lightbox__video-wrap';
      if (videoUrl) {
        const iframe = document.createElement('iframe');
        iframe.src = `${videoUrl}?autoplay=1&rel=0`;
        iframe.title = title;
        iframe.allow =
          'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        wrap.appendChild(iframe);
      }
      if (lightboxContent) lightboxContent.appendChild(wrap);
    } else if (type === 'image') {
      const src = card.dataset.src;
      const img = document.createElement('img');
      img.alt = title;
      if (src) img.src = src;

      // Friendly fallback box if the image file hasn't been dropped in yet
      const showPlaceholder = () => {
        if (!lightboxContent) return;
        lightboxContent.innerHTML = '';
        const placeholder = document.createElement('div');
        placeholder.className = 'lightbox__placeholder';
        const icon = document.createElement('span');
        icon.className = 'lightbox__placeholder-icon';
        icon.textContent = '🌸';
        const heading = document.createElement('p');
        const strong = document.createElement('strong');
        strong.textContent = 'Image not added yet.';
        heading.appendChild(strong);
        const hint = document.createElement('p');
        hint.appendChild(document.createTextNode('Drop your file at '));
        const code = document.createElement('code');
        code.textContent = src || '(no path)';
        hint.appendChild(code);
        hint.appendChild(document.createTextNode(' and it will appear here automatically. You can also use the View Slide / PDF button if available.'));
        placeholder.append(icon, heading, hint);
        lightboxContent.appendChild(placeholder);
      };

      img.onerror = showPlaceholder;
      if (!src) {
        showPlaceholder();
        return;
      }

      if (lightboxContent) lightboxContent.appendChild(img);
    }

    lastFocusedElement = document.activeElement;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    // Focus the close button for keyboard users
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    // Stop any playing video by clearing the iframe
    if (lightboxContent) lightboxContent.innerHTML = '';

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  // Open when clicking any "Preview" button inside an evidence card
  document.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.evidence-card');
      openLightbox(card);
    });
  });

  // Bonus: clicking anywhere on the evidence image also opens the modal
  document.querySelectorAll('.evidence-card').forEach((card) => {
    const media = card.querySelector('.evidence-card__media');
    if (!media) return;
    media.addEventListener('click', () => {
      openLightbox(card);
    });
  });

  // If an image is missing but a PDF/slide exists, offer the PDF from the placeholder
  document.querySelectorAll('.evidence-card[data-doc] .media-fallback').forEach((fallback) => {
    const card = fallback.closest('.evidence-card');
    if (!card) return;
    const doc = card.dataset.doc;
    if (!doc) return;
    const link = document.createElement('a');
    link.className = 'link-btn link-btn--doc';
    link.href = doc;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Open Slide / PDF';
    link.style.marginTop = '8px';
    fallback.appendChild(link);
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  // ESC key closes the modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  /* ----------------------------------------------------------
   * 10. BACK TO TOP (smooth scroll)
   * ---------------------------------------------------------- */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});


