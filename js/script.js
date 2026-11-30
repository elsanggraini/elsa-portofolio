/**
 * ============================================================================
 * ELSA ANGGRAINI PORTFOLIO - SHARED INTERACTIVE SCRIPT
 * ============================================================================
 * Handles:
 *  1. Shared Header, Mobile Drawer & Footer (edit NAV_ITEMS below to add/remove pages)
 *  2. Home Page & Dedicated Page Renderers (driven by window.PORTFOLIO_DATA)
 *  3. Interactive Filters (Skills, Projects + Search + Table/Grid toggle, Experience, Certificates)
 *  4. Accessible Modals (Project Detail Modal, Certificate Preview Modal, CV Summary Modal)
 *  5. Copy-to-Clipboard & Contact Form Validation
 *  6. Scroll Reveal Observer
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* --------------------------------------------------------------------------
     NAVIGATION CONFIGURATION (Edit here to rename, add, or reorder nav links)
     -------------------------------------------------------------------------- */
  const NAV_ITEMS = [
    { key: "home", label: "Home", href: "index.html", desc: "Overview & highlights" },
    { key: "about", label: "About", href: "about.html", desc: "Multidisciplinary bio & skills" },
    { key: "projects", label: "Projects", href: "projects.html", desc: "Full 12-project archive" },
    { key: "education", label: "Education", href: "education.html", desc: "UBSI & JUTEI publication" },
    { key: "experience", label: "Experience", href: "experience.html", desc: "Work & community roles" },
    { key: "certificates", label: "Certificates", href: "certificates.html", desc: "Credentials & trainings" },
    { key: "contacts", label: "Contact", href: "contacts.html", desc: "Get in touch & links" }
  ];

  /* --------------------------------------------------------------------------
     UTILITY HELPERS
     -------------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const ICONS = {
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    github: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
  };

  /* --------------------------------------------------------------------------
     1. SHARED HEADER, MOBILE DRAWER & FOOTER
     -------------------------------------------------------------------------- */
  function renderHeaderAndDrawer() {
    const activePage = document.body.dataset.page || "home";
    const header = document.getElementById("site-header");
    if (!header) return;

    const desktopLinks = NAV_ITEMS.map((item) => {
      const isActive = item.key === activePage ? "active" : "";
      const ariaCurrent = item.key === activePage ? 'aria-current="page"' : "";
      return `<a href="${escapeHtml(item.href)}" class="nav-link ${isActive}" ${ariaCurrent}>${escapeHtml(item.label)}</a>`;
    }).join("");

    const mobileLinks = NAV_ITEMS.map((item) => {
      const isActive = item.key === activePage ? "active" : "";
      const ariaCurrent = item.key === activePage ? 'aria-current="page"' : "";
      return `
        <a href="${escapeHtml(item.href)}" class="drawer-link ${isActive}" ${ariaCurrent}>
          <span>${escapeHtml(item.label)}</span>
          <span class="font-mono" style="font-size:0.75rem;opacity:0.75;">→</span>
        </a>`;
    }).join("");

    header.className = "site-header";
    header.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand-logo" aria-label="${escapeHtml(DATA.profile.fullName)} Home">
          <span>${escapeHtml(DATA.profile.fullName)}</span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          ${desktopLinks}
        </nav>
        <button type="button" class="nav-toggle" id="nav-toggle-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
          ${ICONS.menu}
        </button>
      </div>
    `;

    // Inject Mobile Drawer once
    let drawer = document.getElementById("mobile-drawer");
    if (!drawer) {
      drawer = document.createElement("div");
      drawer.id = "mobile-drawer";
      drawer.className = "mobile-drawer";
      drawer.setAttribute("aria-hidden", "true");
      document.body.appendChild(drawer);
    }

    drawer.innerHTML = `
      <div class="drawer-backdrop" id="drawer-backdrop"></div>
      <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <div class="drawer-header">
          <span class="brand-logo">
            <span>${escapeHtml(DATA.profile.fullName)}</span>
          </span>
          <button type="button" class="nav-toggle" id="drawer-close-btn" aria-label="Close navigation menu">
            ${ICONS.close}
          </button>
        </div>
        <nav class="drawer-nav" aria-label="Mobile navigation links">
          ${mobileLinks}
        </nav>
        <div class="drawer-footer">
          <span class="font-mono" style="font-size:0.75rem;color:var(--text-secondary);">${escapeHtml(DATA.profile.location)}</span>
        </div>
      </aside>
    `;

    const toggleBtn = document.getElementById("nav-toggle-btn");
    const closeBtn = document.getElementById("drawer-close-btn");
    const backdrop = document.getElementById("drawer-backdrop");

    function setDrawer(open) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open) closeBtn.focus();
    }

    toggleBtn.addEventListener("click", () => setDrawer(true));
    closeBtn.addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        setDrawer(false);
        toggleBtn.focus();
      }
    });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const year = new Date().getFullYear();

    const svgEmail = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    const svgGitHub = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;
    const svgLinkedIn = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`;

    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container footer-inner">
        <div>
          <p class="font-serif" style="font-size:1.1rem;font-weight:600;color:var(--text-primary);">
            ${escapeHtml(DATA.profile.fullName)}
          </p>
          <p style="font-size:0.86rem;color:var(--text-secondary);">
            ${escapeHtml(DATA.profile.location)} · Built with HTML5, CSS3 &amp; Vanilla JS
          </p>
        </div>
        <div class="footer-social-links">
          <a href="mailto:${escapeHtml(DATA.profile.email)}"
             class="footer-social-btn" aria-label="Send email to ${escapeHtml(DATA.profile.email)}" title="Email">
            ${svgEmail}
          </a>
          <a href="${escapeHtml(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer"
             class="footer-social-btn" aria-label="GitHub profile" title="GitHub">
            ${svgGitHub}
          </a>
          <a href="${escapeHtml(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer"
             class="footer-social-btn" aria-label="LinkedIn profile" title="LinkedIn">
            ${svgLinkedIn}
          </a>
          <a href="projects.html" class="footer-link footer-link-text">Archive</a>
        </div>
        <p class="font-mono" style="font-size:0.78rem;color:var(--text-secondary);">
          © ${year} ${escapeHtml(DATA.profile.fullName)}
        </p>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     2. SHARED MODALS (Project Detail, Certificate Preview, CV Summary)
     -------------------------------------------------------------------------- */
  function ensureModalRoot() {
    let overlay = document.getElementById("portfolio-modal-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "portfolio-modal-overlay";
      overlay.className = "modal-overlay";
      overlay.setAttribute("aria-hidden", "true");
      overlay.innerHTML = `
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal-header">
            <div id="modal-header-content"></div>
            <button type="button" class="modal-close" id="modal-close-btn" aria-label="Close modal">
              ${ICONS.close}
            </button>
          </div>
          <div class="modal-body" id="modal-body-content"></div>
          <div class="modal-footer" id="modal-footer-content"></div>
        </div>
      `;
      document.body.appendChild(overlay);

      const closeBtn = document.getElementById("modal-close-btn");
      closeBtn.addEventListener("click", closeModal);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.classList.contains("open")) {
          closeModal();
        }
      });
    }
    return overlay;
  }

  let lastFocusedEl = null;

  function openModal({ headerHtml, bodyHtml, footerHtml }) {
    lastFocusedEl = document.activeElement;
    const overlay = ensureModalRoot();
    document.getElementById("modal-header-content").innerHTML = headerHtml;
    document.getElementById("modal-body-content").innerHTML = bodyHtml;
    document.getElementById("modal-footer-content").innerHTML = footerHtml;
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close-btn").focus();
  }

  function closeModal() {
    const overlay = document.getElementById("portfolio-modal-overlay");
    if (!overlay) return;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openProjectModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    const publishedMarkup = project.publishedBadge
      ? `<span class="published-pill" style="margin-bottom:0.5rem;">${escapeHtml(project.publishedBadge)}</span>`
      : "";

    const headerHtml = `
      <div>
        ${publishedMarkup}
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.6rem;margin-bottom:0.45rem;">
          <span class="category-badge" data-tone="${escapeHtml(project.tone)}">${escapeHtml(project.categoryLabel)}</span>
          <span class="font-mono" style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(project.year)}</span>
        </div>
        <h2 id="modal-title" class="font-serif" style="font-size:clamp(1.35rem,3vw,1.75rem);line-height:1.25;">
          ${escapeHtml(project.fullTitle || project.title)}
        </h2>
      </div>
    `;

    const bodyHtml = `
      <div>
        <div class="modal-section-label">Overview</div>
        <p style="color:var(--text-secondary);">${escapeHtml(project.summary)}</p>
      </div>
      <div>
        <div class="modal-section-label">Workflow &amp; Architecture</div>
        <ul class="modal-list">
          ${project.workflow.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <div class="modal-section-label">Key Outcomes &amp; Findings</div>
        <ul class="modal-list">
          ${project.outcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <div class="modal-section-label">Tech Stack</div>
        <div class="tag-list">
          ${project.tech.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
    `;

    const footerButtons = [];
    if (project.githubUrl) {
      footerButtons.push(
        `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${ICONS.github} <span>GitHub Profile / Repo</span></a>`
      );
    }
    if (project.liveUrl) {
      footerButtons.push(
        `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${ICONS.external} <span>View Reference</span></a>`
      );
    }
    footerButtons.push(`<button type="button" class="btn btn-ghost" id="modal-done-btn">Close</button>`);

    openModal({
      headerHtml,
      bodyHtml,
      footerHtml: footerButtons.join("")
    });

    const doneBtn = document.getElementById("modal-done-btn");
    if (doneBtn) doneBtn.addEventListener("click", closeModal);
  }

  function openCertificateModal(certId) {
    const cert = DATA.certificates.find((c) => c.id === certId);
    if (!cert) return;

    const headerHtml = `
      <div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.6rem;margin-bottom:0.45rem;">
          <span class="category-badge" data-tone="research">${escapeHtml(cert.domain)}</span>
          <span class="font-mono" style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(cert.year)}</span>
        </div>
        <h2 id="modal-title" class="font-serif" style="font-size:clamp(1.3rem,3vw,1.65rem);line-height:1.25;">
          ${escapeHtml(cert.title)}
        </h2>
      </div>
    `;

    const bodyHtml = `
      <div class="card" style="background:rgba(2,5,24,0.6);">
        <div class="modal-section-label">Issuing Organization</div>
        <p style="font-weight:600;color:var(--accent-cream);margin-bottom:0.5rem;">${escapeHtml(cert.issuer)}</p>
        <p class="font-mono" style="font-size:0.78rem;color:var(--text-secondary);">Credential Ref: ${escapeHtml(cert.credentialId)}</p>
      </div>
      <div>
        <div class="modal-section-label">Certification Scope</div>
        <p style="color:var(--text-secondary);">${escapeHtml(cert.summary)}</p>
      </div>
      <div>
        <div class="modal-section-label">Competency Highlights</div>
        <ul class="modal-list">
          ${cert.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>
    `;

    openModal({
      headerHtml,
      bodyHtml,
      footerHtml: `<button type="button" class="btn btn-primary" id="modal-done-btn">Close Preview</button>`
    });

    const doneBtn = document.getElementById("modal-done-btn");
    if (doneBtn) doneBtn.addEventListener("click", closeModal);
  }

  function handleCvDownload() {
    if (DATA.profile.cvUrl) {
      window.open(DATA.profile.cvUrl, "_blank", "noopener,noreferrer");
      return;
    }
    const headerHtml = `
      <div>
        <span class="category-badge" data-tone="research" style="margin-bottom:0.45rem;">Curriculum Vitae Summary</span>
        <h2 id="modal-title" class="font-serif" style="font-size:1.55rem;">${escapeHtml(DATA.profile.fullName)}</h2>
        <p class="font-mono" style="font-size:0.8rem;color:var(--text-secondary);margin-top:0.25rem;">
          ${escapeHtml(DATA.education.degree)} · ${escapeHtml(DATA.education.gpa)} · ${escapeHtml(DATA.profile.location)}
        </p>
      </div>
    `;
    const bodyHtml = `
      <div>
        <div class="modal-section-label">Profile Summary</div>
        <p style="color:var(--text-secondary);">${escapeHtml(DATA.profile.heroSummary)}</p>
      </div>
      <div>
        <div class="modal-section-label">Academic &amp; Publication</div>
        <p style="color:var(--text-primary);font-weight:600;">${escapeHtml(DATA.education.institution)} (${escapeHtml(DATA.education.period)})</p>
        <p style="color:var(--text-secondary);font-size:0.92rem;margin-top:0.25rem;">
          Published in ${escapeHtml(DATA.education.publication.journal)} (${escapeHtml(DATA.education.publication.issue)} · ${escapeHtml(DATA.education.publication.indexing)})
        </p>
      </div>
      <div>
        <div class="modal-section-label">Experience Snapshot</div>
        <ul class="modal-list">
          ${DATA.experiences
            .map((e) => `<li><strong>${escapeHtml(e.role)}</strong> — ${escapeHtml(e.organization)} (${escapeHtml(e.period)})</li>`)
            .join("")}
        </ul>
      </div>
      <p class="font-mono" style="font-size:0.76rem;color:var(--text-secondary);background:rgba(2,5,24,0.55);padding:0.75rem;border-radius:6px;border:1px solid var(--border-subtle);">
        Tip for customization: Add your PDF path to <code>profile.cvUrl</code> inside <code>js/data.js</code> to link directly to your PDF file.
      </p>
    `;
    openModal({
      headerHtml,
      bodyHtml,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="print-cv-btn">Print / Save PDF</button>
        <a href="contacts.html" class="btn btn-primary">Contact Elsa</a>
      `
    });
    const printBtn = document.getElementById("print-cv-btn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
  }

  /* --------------------------------------------------------------------------
     3. REUSABLE COMPONENT RENDERERS
     -------------------------------------------------------------------------- */
  function createProjectCardHtml(project) {
    const publishedMarkup = project.publishedBadge
      ? `<div><span class="published-pill">${escapeHtml(project.publishedBadge)}</span></div>`
      : "";
    return `
      <article class="card card-interactive project-card reveal" tabindex="0" role="button" data-project-id="${escapeHtml(project.id)}" aria-label="View details for ${escapeHtml(project.title)}">
        <div class="project-card-top">
          <span class="category-badge" data-tone="${escapeHtml(project.tone)}">${escapeHtml(project.categoryLabel)}</span>
          <span class="project-year">${escapeHtml(project.year)}</span>
        </div>
        ${publishedMarkup}
        <h3 class="project-card-title">${escapeHtml(project.title)}</h3>
        <p class="project-card-desc">${escapeHtml(project.summary)}</p>
        <div class="tag-list">
          ${project.tech.slice(0, 4).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-card-footer">
          <span class="font-mono" style="font-size:0.76rem;color:var(--accent-cream);">View case study →</span>
        </div>
      </article>
    `;
  }

  function bindProjectModalTriggers(container) {
    if (!container) return;
    container.querySelectorAll("[data-project-id]").forEach((el) => {
      const openHandler = (e) => {
        if (e.target.closest("a")) return; // Allow external links inside row to open normally
        openProjectModal(el.dataset.projectId);
      };
      el.addEventListener("click", openHandler);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(el.dataset.projectId);
        }
      });
    });
  }

  /* --- Skills Matrix (About & Home) --- */

  /* ── Skill Icon Map (all inline SVG — zero CDN font dependency) ──────────
     Every skill has its own recognisable SVG so icons always render.    */
  const SKILL_ICON_MAP = {
    // ── Data & Analytics ─────────────────────────────────────────────────
    "Python":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#3776AB" d="M63.6 3.6c-6.1 0-11 2.1-14.5 5.6C45.5 12.8 44 17.9 44 23.5V33h20v3.3H33.5C27.9 36.3 23.1 40 20.3 46c-2.8 6-2.8 14 0 20 2.8 6 7.6 9.7 13.2 9.7H44V65.6c0-6.6 5.7-12.3 12.3-12.3h21.4c5.5 0 9.9-4.5 9.9-10V23.5c0-5.5-4.6-9.9-9.9-9.9zM52.1 11.6c2.2 0 3.9 1.8 3.9 3.9s-1.8 3.9-3.9 3.9-3.9-1.8-3.9-3.9 1.8-3.9 3.9-3.9z"/><path fill="#FFD43B" d="M84.5 33h-9.6v10.4c0 6.6-5.7 12.3-12.3 12.3H41.2c-5.5 0-9.9 4.5-9.9 10v18.8c0 5.5 4.6 9.9 9.9 9.9h21.4c6.1 0 11-2.1 14.5-5.6 3.6-3.6 5.1-8.7 5.1-14.3V65h-20v-3.3h30.5c5.6 0 10.4-3.7 13.2-9.7 2.8-6 2.8-14 0-20-2.8-6-7.6-9.7-13.2-9.7h-.2zM63.1 90c2.2 0 3.9 1.8 3.9 3.9s-1.8 3.9-3.9 3.9-3.9-1.8-3.9-3.9 1.7-3.9 3.9-3.9z"/></svg>',
    "PySpark":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#E25A1C" d="M55 20L10 46v36l45 25 45-25V46L55 20zm0 7l36 20v30L55 103 19 77V47L55 27z"/><circle cx="55" cy="64" r="16" fill="#E25A1C" opacity="0.9"/><circle cx="55" cy="64" r="8" fill="#fff"/></svg>',
    "Scikit-learn":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#F7931E" d="M64 10C34.2 10 10 34.2 10 64s24.2 54 54 54 54-24.2 54-54S93.8 10 64 10zm0 97C37.5 107 16 85.5 16 59s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48z"/><path fill="#3499CD" d="M64 34c-16.6 0-30 13.4-30 30s13.4 30 30 30 30-13.4 30-30-13.4-30-30-30zm0 48c-9.9 0-18-8.1-18-18s8.1-18 18-18 18 8.1 18 18-8.1 18-18 18z"/></svg>',
    "Pandas / NumPy":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><rect x="10" y="8" width="14" height="112" fill="#150458"/><rect x="54" y="8" width="14" height="112" fill="#150458"/><rect x="30" y="32" width="22" height="8" fill="#150458"/><rect x="30" y="52" width="22" height="8" fill="#150458"/><rect x="30" y="72" width="22" height="8" fill="#150458"/><rect x="74" y="32" width="22" height="8" fill="#150458"/><rect x="74" y="52" width="22" height="8" fill="#150458"/><rect x="74" y="72" width="22" height="8" fill="#150458"/><rect x="98" y="8" width="14" height="112" fill="#150458"/></svg>',
    "MongoDB":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#4FAA41" d="M64.4 9.3C45.5 24.6 36 44.6 36 64c0 15.6 5.5 28.4 16.5 38.2 2.3 2 4.2 5.5 4.5 8.5l1 7.5h13l1-7.5c.3-3 2.1-6.5 4.4-8.5C87.5 92.4 93 79.6 93 64c-.1-19.4-9.5-39.4-28.6-54.7z"/><path fill="#3F9142" d="M64 102.5c-.7 0-1.4-.1-2-.3V30.6c.6-.2 1.3-.3 2-.3V102.5z"/></svg>',
    "MySQL":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#00618A" d="M2 2h38.4c5.9 7.6 11.1 15.5 14.6 24.4H2V2zm0 44.6h59.3c1.1 7.8 1.6 15.9 1.5 24.1H2V46.6zm0 44.3h60.5c-1.1 8.1-3.1 16.1-5.9 23.8H2V90.9zm81.8-88.9h42.4v24.4H89.8c-1.4-8.4-3.4-16.6-6-24.4zm-7.9 44.6h50.3v24.1H76.6c-.1-8.2.2-16.4 1.1-24.1zM79 90.9h47.2v23.8H84.9c-2.2-7.7-4-15.7-5.9-23.8z"/></svg>',
    "SQLite":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#0F80CC" d="M108 4c-9.3-3.5-19.8-4.5-31.5-2.5C61.4 4.1 46.4 11.8 34.4 23.3 20 37.2 11.4 55.5 9.3 70c-1.6 10.6 0 19.4 4.7 25.4l2.9 3.7-3.4 3.4c-5.9 5.9-7.5 15.1-4.1 23.3 3.4 8.2 11.4 13.9 20.4 14.4l3.5.2.6 3.4c1.4 7.5 7.1 12.9 14.4 13.5 8.5.7 17.4-3.9 21.7-11.5l1.9-3.3 3.6.3c12.8 1.1 21.4-7.7 23.1-19.3 1.4-9.1-1.6-18.1-7.9-24l-2.5-2.3 1.1-3.5c5.4-16.6 5.4-37-1.2-56.1-3.4-9.7-9-18.5-16.1-25z"/><circle cx="64" cy="52" r="22" fill="#003B57"/></svg>',
    "RapidMiner":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="1em" height="1em"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    "FastF1":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="1em" height="1em"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l3.5 2"/></svg>',
    "OpenCV":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><circle cx="64" cy="20" r="18" fill="#5C8DBC"/><circle cx="20" cy="96" r="18" fill="#E84020"/><circle cx="108" cy="96" r="18" fill="#62AE48"/><path d="M64 38C47 54 43 76 54 93" stroke="#5C8DBC" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M54 93C41 110 20 114 20 114" stroke="#E84020" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M64 38C81 54 85 76 74 93" stroke="#5C8DBC" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M74 93C87 110 108 114 108 114" stroke="#62AE48" stroke-width="8" fill="none" stroke-linecap="round"/></svg>',
    // ── Mobile & Backend ─────────────────────────────────────────────────
    "Flutter":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#54C5F8" d="M14 64L75.4 2.6h38.7L33.4 84z"/><path fill="#01579B" d="M114.1 64l-18.5 18.4L75.4 2.6h38.7z" opacity=".5"/><path fill="#29B6F6" d="M75.4 125.4h38.7L75.4 86.8 56.6 68l18.8 57.4z"/><path fill="#01579B" d="M56.6 107.2l18.8 18.2-18.8-57.4-18.5 18.4z" opacity=".6"/></svg>',
    "Dart":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#00B4FF" d="M24.6 115.4l-11.9-11.9c-3.4-3.4-3.4-8.9 0-12.3l69.3-69.3 24.2 24.2-69.3 69.3c-3.4 3.4-9 3.4-12.3 0z"/><path fill="#00B4FF" d="M31.1 7.5c3.4-3.4 8.9-3.4 12.3 0l69.3 69.3-24.2 24.2L19.2 31.7 31.1 7.5z" opacity=".7"/></svg>',
    "Laravel":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#FF2D20" d="M118.3 36.4l-34-19.6a4.9 4.9 0 00-4.9 0l-34 19.6a4.9 4.9 0 00-2.4 4.2v39.2c0 1.7.9 3.3 2.4 4.2l34 19.6a4.9 4.9 0 004.9 0l34-19.6a4.9 4.9 0 002.4-4.2V40.6a4.9 4.9 0 00-2.4-4.2zm-36.4 50l-27.5-15.9V54.6L81.9 70.4l27.5-15.8v15.9L81.9 86.4z"/></svg>',
    "Java (OOP / JDK 17)":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#EA2D2E" d="M47.6 67.9s-4.4 2.6 3.1 3.4c9.1 1 13.7.9 23.7-1 0 0 2.6 1.6 6.3 3.1-22.5 9.6-50.9-.6-33.1-5.5zm-2.7-12.5s-4.9 3.6 2.6 4.4c9.6 1 17.2 1 30.3-1.4 0 0 1.8 1.8 4.6 2.8-26.9 7.9-56.8.6-37.5-5.8z"/><path fill="#5382A1" d="M74.3 14.5s12 12-11.4 30.5c-18.8 14.8-4.3 23.3 0 33-10.9-9.9-18.9-18.6-13.6-26.7 7.9-11.9 29.8-17.6 25-36.8zm-6.7 60.5c2.2 2.6.9 4.8.9 4.8s14.1-7.3 7.4-16.4c-6.3-8.5-11.1-12.7 14.9-27.3 0 0-41.1 10.3-23.2 38.9z"/></svg>',
    "Firebase":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#FFA000" d="M22.8 103.2L39.4 19.5l26.2 51.4z"/><path fill="#F57F17" d="M67.9 67.4l-3.8-19.1L82.6 16z"/><path fill="#FFCA28" d="M22.8 103.2l1.3-1 42.7-25.3 1.1.6-23.1 25.7z"/><path fill="#FFA000" d="M82.6 16L65.6 71 44.8 28.3z"/><path fill="#F57F17" d="M82.6 16L65.6 71l17 36.8 20.6-70.4z"/><path fill="#FFCA28" d="M22.8 103.2l60.7-32.5 19.7 37.1L46.3 125.9z"/></svg>',
    "Postman":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><circle cx="64" cy="64" r="56" fill="#FF6C37"/><path fill="#fff" d="M44 44h16v8H52v24h-8V44zm24 0h16v8H76v8h8v8h-8v8h8v8H68V44z"/></svg>',
    "HTML5 & CSS3":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#E54C21" d="M19.4 112.5L8 8h112l-11.5 104.5L64 124z"/><path fill="#EF7021" d="M64 116.5l36.5-10.1 9.9-110.9H64z"/><path fill="#EBEBEB" d="M64 66H44.3l-1.4-15.6H64V35.1H27.1L30.7 73H64zm0 29.3l-.1.1-18.4-5-1.2-13.4H29.5l2.4 26.5L63.9 113V95.3z"/><path fill="#fff" d="M64 66v15.4h18.4l-1.7 19.3L64 103.7v17.6l31.6-8.8 2.3-26.5H64zm0-30.9v15.3h34.3l1.3-15.3z"/></svg>',
    "Vanilla JavaScript":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#F0DB4F" d="M2 2h125v125H2z"/><path fill="#323330" d="M67.4 95.4c1.8 3 4.3 5.3 8.6 5.3 3.6 0 5.9-1.8 5.9-4.3 0-3-2.4-4-6.4-5.7l-2.2-.9c-6.4-2.7-10.6-6.1-10.6-13.3 0-6.6 5-11.6 12.9-11.6 5.6 0 9.6 1.9 12.5 7l-6.8 4.4c-1.5-2.7-3.1-3.8-5.7-3.8-2.6 0-4.3 1.7-4.3 3.8 0 2.7 1.7 3.7 5.5 5.3l2.2.9c7.5 3.2 11.8 6.5 11.8 13.9 0 7.9-6.2 12.3-14.6 12.3-8.2 0-13.5-3.9-16.1-9l7.3-4.3zM39.3 96c1.3 2.4 2.5 4.4 5.3 4.4 2.7 0 4.4-1.1 4.4-5.1V65.4h8.5v30c0 8.4-4.9 12.2-12.1 12.2-6.5 0-10.3-3.4-12.2-7.4L39.3 96z"/></svg>',
    "OOP Architecture":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="1em" height="1em"><rect x="1" y="2" width="6" height="4" rx="1"/><rect x="9" y="2" width="6" height="4" rx="1"/><rect x="17" y="2" width="6" height="4" rx="1"/><rect x="4" y="18" width="6" height="4" rx="1"/><rect x="14" y="18" width="6" height="4" rx="1"/><path d="M4 6v4h16V6M7 18v-4M17 18v-4M12 14v.01"/></svg>',
    "C++ / Arduino (ESP32)":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#00979D" d="M64 4C31 4 4 31 4 64s27 60 60 60 60-27 60-60S97 4 64 4zm0 108c-26.5 0-48-21.5-48-48S37.5 16 64 16s48 21.5 48 48-21.5 48-48 48z"/><path fill="#00979D" d="M64 32c-17.7 0-32 14.3-32 32s14.3 32 32 32 32-14.3 32-32-14.3-32-32-32zm12.5 36.5h-5v5h-5v-5h-5v-5h5v-5h5v5h5v5zm19 0h-5v5h-5v-5h-5v-5h5v-5h5v5h5v5zM51.6 73c-5-2.4-8.5-7.6-8.5-13.5 0-8.3 6.7-15 15-15 4.9 0 9.3 2.4 12 6l-4.3 2.5c-1.8-2.5-4.7-4-7.7-4-5.3 0-9.5 4.2-9.5 9.5s4.2 9.5 9.5 9.5c3.1 0 5.9-1.5 7.7-4l4.3 2.5c-2.7 3.6-7.1 6-12 6-2.3 0-4.5-.5-6.5-1.5z"/></svg>',
    // ── System & Design ───────────────────────────────────────────────────
    "UML / ERD / LRS":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="1em" height="1em"><rect x="1" y="4" width="6" height="4" rx="1"/><rect x="9" y="4" width="6" height="4" rx="1"/><rect x="17" y="4" width="6" height="4" rx="1"/><rect x="4" y="16" width="7" height="4" rx="1"/><rect x="13" y="16" width="7" height="4" rx="1"/><path d="M4 8v3h16V8M7.5 16v-3M16.5 16v-3"/></svg>',
    "SDLC Analysis":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="1em" height="1em"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    "Figma":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#0ACF83" d="M45.5 129c12.4 0 22.5-10.1 22.5-22.5V84H45.5C33.1 84 23 94.1 23 106.5S33.1 129 45.5 129z"/><path fill="#A259FF" d="M23 64c0-12.4 10.1-22.5 22.5-22.5H68V86.5H45.5C33.1 86.5 23 76.4 23 64z"/><path fill="#F24E1E" d="M23 21.5C23 9.1 33.1-1 45.5-1H68v45H45.5C33.1 44 23 33.9 23 21.5z"/><path fill="#FF7262" d="M68-1h22.5C102.9-1 113 9.1 113 21.5S102.9 44 90.5 44H68V-1z"/><path fill="#1ABCFE" d="M113 64c0 12.4-10.1 22.5-22.5 22.5S68 76.4 68 64s10.1-22.5 22.5-22.5S113 51.6 113 64z"/></svg>',
    "Wireframing & Prototyping":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="1em" height="1em"><rect x="3" y="3" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><rect x="6" y="6" width="5" height="4" rx="1"/><line x1="13" y1="7" x2="17" y2="7"/><line x1="13" y1="10" x2="16" y2="10"/></svg>',
    "Canva":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><circle cx="64" cy="64" r="60" fill="#00C4CC"/><path fill="#fff" d="M64 24c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40zm0 68c-15.5 0-28-12.5-28-28s12.5-28 28-28 28 12.5 28 28-12.5 28-28 28z"/><circle cx="64" cy="64" r="10" fill="#fff"/></svg>',
    "FlutLab":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#54C5F8" d="M14 64L75.4 2.6h38.7L33.4 84z" opacity="0.6"/><path fill="#01579B" d="M114.1 64l-18.5 18.4L75.4 2.6h38.7z" opacity="0.4"/><path fill="#29B6F6" d="M75.4 125.4h38.7L75.4 86.8 56.6 68l18.8 57.4z"/></svg>',
    "Adobe Illustrator":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><rect x="2" y="2" width="124" height="124" rx="8" fill="#330000"/><path fill="#FF9A00" d="M64.4 76.3H44.1L40 90H26l19.4-52h18.9L83 90H69.1zM47.3 65.4h13.9L54.3 42.4z"/><path fill="#FF9A00" d="M89 90V38h13v52z"/></svg>',
    "Git & GitHub":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#F34F29" d="M124.7 58.5L69.5 3.3c-3-3-7.9-3-10.9 0l-10.8 10.8 13.7 13.7c3.2-1.1 6.9-.4 9.5 2.2 2.6 2.6 3.3 6.4 2.1 9.6l13.2 13.2c3.2-1.1 7-.4 9.6 2.2 3.6 3.6 3.6 9.6 0 13.2-3.6 3.6-9.6 3.6-13.2 0-2.7-2.7-3.4-6.7-2-10l-12.3-12.3v32.4c.9.4 1.7 1 2.4 1.7 3.6 3.6 3.6 9.6 0 13.2-3.6 3.6-9.6 3.6-13.2 0-3.6-3.6-3.6-9.6 0-13.2.9-.9 1.9-1.6 3-2.1V46.1c-1.1-.5-2.1-1.2-3-2.1-2.8-2.8-3.4-6.9-1.9-10.3L40.4 20.1 3.3 57.2c-3 3-3 7.9 0 10.9l55.2 55.2c3 3 7.9 3 10.9 0l55.3-55.3c3-3 3-7.9 0-10.9v.4z"/></svg>',
    "Windows Client Support":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#00ADEF" d="M4 4h56v56H4zm64 0h56v56H68zM4 68h56v56H4zm64 0h56v56H68z"/></svg>',
    "Ms. Word / Excel":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><rect x="2" y="2" width="124" height="124" rx="4" fill="#217346"/><path fill="#fff" d="M20 28h88v8H20zm0 20h88v8H20zm0 20h88v8H20zm0 20h56v8H20z"/></svg>',
    // ── Admin & Tools ─────────────────────────────────────────────────────
    "Google Spreadsheet":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#0F9D58" d="M80 4H32C25.4 4 20 9.4 20 16v96c0 6.6 5.4 12 12 12h64c6.6 0 12-5.4 12-12V32L80 4z"/><path fill="#fff" d="M80 4v28h28L80 4z" opacity=".3"/><path fill="#fff" d="M36 54h56v7H36zm0 15h56v7H36zm0 15h56v7H36zm0-45h34v7H36z"/></svg>',
    "Apps Script":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><circle cx="64" cy="64" r="60" fill="#4285F4"/><path fill="#fff" d="M44 42h14v8H52v30h-8V42zm20 0h14v8H72v8h8v8h-8v8h8v8H64V42z"/><path fill="#F9AB00" d="M86 100l-7-7 18-18 7 7z"/></svg>',
    "Google Docs":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#4285F4" d="M80 4H32C25.4 4 20 9.4 20 16v96c0 6.6 5.4 12 12 12h64c6.6 0 12-5.4 12-12V32L80 4z"/><path fill="#fff" d="M80 4v28h28L80 4z" opacity=".3"/><path fill="#fff" d="M36 55h56v7H36zm0 15h56v7H36zm0 15h40v7H36zm0-44h34v7H36z"/></svg>',
    "Microsoft Word":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#2B579A" d="M80 4H32C25.4 4 20 9.4 20 16v96c0 6.6 5.4 12 12 12h64c6.6 0 12-5.4 12-12V32L80 4z"/><path fill="#fff" d="M80 4v28h28L80 4z" opacity=".3"/><path fill="#fff" d="M38 42h52v7H38zm0 15h52v7H38zm0 15h52v7H38zm0 15h34v7H38z"/><text x="38" y="58" font-family="Arial" font-size="22" fill="#fff" font-weight="bold">W</text></svg>',
    "Microsoft Excel":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><path fill="#217346" d="M80 4H32C25.4 4 20 9.4 20 16v96c0 6.6 5.4 12 12 12h64c6.6 0 12-5.4 12-12V32L80 4z"/><path fill="#fff" d="M80 4v28h28L80 4z" opacity=".3"/><path fill="#fff" d="M36 54h26v8H36zm30 0h26v8H66zm-30 16h26v8H36zm30 0h26v8H66zm-30 16h26v8H36zm30 0h26v8H66z"/><text x="36" y="52" font-family="Arial" font-size="22" fill="#fff" font-weight="bold">X</text></svg>',
    "Google Colab":
      '<svg viewBox="0 0 128 128" width="1em" height="1em"><circle cx="64" cy="64" r="58" fill="#F9AB00"/><circle cx="44" cy="64" r="18" fill="#fff"/><circle cx="84" cy="64" r="18" fill="#E8710A"/><circle cx="64" cy="64" r="12" fill="#F9AB00"/></svg>'
  };

  /* Domain card header icons */
  const DOMAIN_ICON_SVG = {
    "Data": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>',
    "Development": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    "Architecture & UI/UX": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    "Admin & Tools": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>'
  };

  function getSkillIconHtml(skillName) {
    const svg = SKILL_ICON_MAP[skillName];
    if (!svg) return "";
    return '<span class="skill-icon-svg" aria-hidden="true">' + svg + '</span>';
  }

  function renderSkillsSection(filterContainerId, gridContainerId) {
    const filterEl = document.getElementById(filterContainerId);
    const gridEl = document.getElementById(gridContainerId);
    if (!gridEl) return;

    const domains = ["All", ...DATA.skills.map((s) => s.domain)];
    let activeDomain = "All";

    function draw() {
      if (filterEl) {
        filterEl.innerHTML = domains
          .map(
            (d) =>
              `<button type="button" class="filter-pill ${d === activeDomain ? "active" : ""}" data-skill-domain="${escapeHtml(d)}">${escapeHtml(d)}</button>`
          )
          .join("");

        filterEl.querySelectorAll("[data-skill-domain]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeDomain = btn.dataset.skillDomain;
            draw();
          });
        });
      }

      const items =
        activeDomain === "All"
          ? DATA.skills
          : DATA.skills.filter((s) => s.domain === activeDomain);

      gridEl.innerHTML = items
        .map(
          (group) => {
            const domainIconHtml = DOMAIN_ICON_SVG[group.domain] || `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>`;
            return `
            <article class="card skill-group-card reveal is-visible">
              <div class="skill-card-header">
                <div class="skill-card-icon">${domainIconHtml}</div>
                <div class="skill-card-titles">
                  <div class="skill-group-meta">${escapeHtml(group.eyebrow)}</div>
                  <h3>${escapeHtml(group.title)}</h3>
                </div>
              </div>
              <div class="tag-list skill-tag-list">
                ${group.items.map((skill) => `
                  <span class="tech-tag skill-tag">
                    ${getSkillIconHtml(skill)}
                    <span>${escapeHtml(skill)}</span>
                  </span>`).join("")}
              </div>
            </article>
          `}
        )
        .join("");
    }

    draw();
  }

  /* --- Experience Timeline --- */
  function renderExperienceSection(filterContainerId, listContainerId, limit) {
    const filterEl = document.getElementById(filterContainerId);
    const listEl = document.getElementById(listContainerId);
    if (!listEl) return;

    const categories = ["All", "Internship", "Tech & Community", "Leadership & PR"];
    let activeCat = "All";

    function draw() {
      if (filterEl) {
        filterEl.innerHTML = categories
          .map(
            (c) =>
              `<button type="button" class="filter-pill ${c === activeCat ? "active" : ""}" data-exp-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
          )
          .join("");

        filterEl.querySelectorAll("[data-exp-cat]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeCat = btn.dataset.expCat;
            draw();
          });
        });
      }

      let items =
        activeCat === "All"
          ? DATA.experiences
          : DATA.experiences.filter((exp) => exp.category === activeCat);

      if (limit && activeCat === "All") {
        items = items.slice(0, limit);
      }

      listEl.innerHTML = items
        .map(
          (exp) => `
          <article class="card timeline-item reveal is-visible">
            <div class="exp-header">
              <div>
                <div class="font-mono" style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-secondary);margin-bottom:0.25rem;">
                  ${escapeHtml(exp.typeLabel)} · ${escapeHtml(exp.category)}
                </div>
                <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
                <div class="exp-org">${escapeHtml(exp.organization)}</div>
              </div>
              <span class="exp-period">${escapeHtml(exp.period)}</span>
            </div>
            <p style="color:var(--text-secondary);font-size:0.94rem;">${escapeHtml(exp.description)}</p>
          </article>
        `
        )
        .join("");
    }

    draw();
  }

  /* --- Certificates Grid + Preview Modal --- */
  function renderCertificatesSection(filterContainerId, gridContainerId, limit) {
    const filterEl = document.getElementById(filterContainerId);
    const gridEl = document.getElementById(gridContainerId);
    if (!gridEl) return;

    const domains = ["All", "Software & Tech", "Data & Analytics", "Leadership & Design"];
    let activeDomain = "All";

    function draw() {
      if (filterEl) {
        filterEl.innerHTML = domains
          .map(
            (d) =>
              `<button type="button" class="filter-pill ${d === activeDomain ? "active" : ""}" data-cert-domain="${escapeHtml(d)}">${escapeHtml(d)}</button>`
          )
          .join("");

        filterEl.querySelectorAll("[data-cert-domain]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeDomain = btn.dataset.certDomain;
            draw();
          });
        });
      }

      let items =
        activeDomain === "All"
          ? DATA.certificates
          : DATA.certificates.filter((c) => c.domain === activeDomain);

      if (limit && activeDomain === "All") {
        items = items.slice(0, limit);
      }

      gridEl.innerHTML = items
        .map(
          (cert) => `
          <article class="card card-interactive cert-card reveal is-visible" tabindex="0" role="button" data-cert-id="${escapeHtml(cert.id)}" aria-label="Preview certificate ${escapeHtml(cert.title)}">
            <div class="project-card-top">
              <span class="category-badge" data-tone="research">${escapeHtml(cert.domain)}</span>
              <span class="project-year">${escapeHtml(cert.year)}</span>
            </div>
            <h3 class="project-card-title" style="font-size:1.18rem;">${escapeHtml(cert.title)}</h3>
            <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
            <p style="color:var(--text-secondary);font-size:0.9rem;flex-grow:1;">${escapeHtml(cert.summary)}</p>
            <div class="project-card-footer">
              <span class="font-mono" style="font-size:0.76rem;color:var(--accent-cream);">Preview credential →</span>
            </div>
          </article>
        `
        )
        .join("");

      gridEl.querySelectorAll("[data-cert-id]").forEach((el) => {
        el.addEventListener("click", () => openCertificateModal(el.dataset.certId));
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openCertificateModal(el.dataset.certId);
          }
        });
      });
    }

    draw();
  }

  /* --------------------------------------------------------------------------
     4. PAGE-SPECIFIC INITIALIZERS
     -------------------------------------------------------------------------- */
  function initHomePage() {
    // Hero fields
    const greetingEl = document.getElementById("hero-greeting");
    const headlineEl = document.getElementById("hero-headline");
    const subHeadlineEl = document.getElementById("hero-subheadline");
    const summaryEl = document.getElementById("hero-summary");
    const highlightsEl = document.getElementById("hero-highlights");
    const statsEl = document.getElementById("hero-stats");
    const quickNavEl = document.getElementById("quick-nav-grid");

    if (greetingEl) {
      // Keep the wave emoji already in HTML; only update if element is empty
      if (!greetingEl.querySelector(".greeting-wave")) {
        greetingEl.innerHTML = `${escapeHtml(DATA.profile.greeting)} <span class="greeting-wave" aria-hidden="true">👋</span>`;
      }
    }
    if (headlineEl) headlineEl.textContent = DATA.profile.headline;
    if (subHeadlineEl) subHeadlineEl.textContent = DATA.profile.subHeadline;
    if (summaryEl) summaryEl.textContent = DATA.profile.heroSummary;

    // Profile Highlights and Quick Nav removed — no-op for removed elements

    if (statsEl) {
      statsEl.innerHTML = DATA.stats
        .map(
          (stat) => `
          <div class="stat-card">
            <div class="stat-value">${escapeHtml(stat.value)}</div>
            <div class="stat-label">${escapeHtml(stat.label)}</div>
          </div>`
        )
        .join("");
    }

    if (quickNavEl) {
      quickNavEl.innerHTML = NAV_ITEMS.filter((item) => item.key !== "home")
        .map(
          (item) => `
          <a href="${escapeHtml(item.href)}" class="quick-nav-card">
            <div>
              <div class="quick-nav-title">${escapeHtml(item.label)}</div>
              <div class="quick-nav-desc">${escapeHtml(item.desc)}</div>
            </div>
            <span class="quick-nav-arrow" aria-hidden="true">→</span>
          </a>`
        )
        .join("");
    }

    // About preview (now full-width, Core Focus card removed)
    const aboutTextEl = document.getElementById("home-about-paragraphs");
    if (aboutTextEl) {
      aboutTextEl.innerHTML = DATA.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
    renderSkillsSection("home-skills-filters", "home-skills-grid");

    // Education preview
    renderEducationContent("home-education-container");

    // Featured Projects (3 cards from sketch)
    const featuredEl = document.getElementById("featured-projects-grid");
    if (featuredEl) {
      const featured = DATA.projects.filter((p) => p.featured).slice(0, 3);
      featuredEl.innerHTML = featured.map(createProjectCardHtml).join("");
      bindProjectModalTriggers(featuredEl);
    }

    // Experience & Certificates previews
    renderExperienceSection("home-exp-filters", "home-exp-list");
    renderCertificatesSection("home-cert-filters", "home-cert-grid");

    // Quick Contact links
    const availabilityEl = document.getElementById("home-availability");
    const locationEl = document.getElementById("home-location");
    const connectLinksEl = document.getElementById("home-connect-links");
    if (availabilityEl) availabilityEl.textContent = DATA.profile.availabilityNote;
    if (locationEl) locationEl.textContent = DATA.profile.location;
    if (connectLinksEl) {
      connectLinksEl.innerHTML = `
        <a href="mailto:${escapeHtml(DATA.profile.email)}" class="btn btn-primary contact-icon-btn">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <span>Email Me</span>
        </a>
        <button type="button" class="btn btn-secondary contact-icon-btn" data-copy-text="${escapeHtml(DATA.profile.email)}">
          ${ICONS.copy} <span>Copy Email</span>
        </button>
        <a href="${escapeHtml(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary contact-icon-btn">
          ${ICONS.github} <span>GitHub</span>
        </a>
        <a href="${escapeHtml(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary contact-icon-btn">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          <span>LinkedIn</span>
        </a>
        <a href="contacts.html" class="btn btn-ghost">Contact Form →</a>
      `;
    }
  }

  function initAboutPage() {
    const paragraphsEl = document.getElementById("about-paragraphs");
    const pillarsEl = document.getElementById("about-pillars");

    if (paragraphsEl) {
      paragraphsEl.innerHTML = DATA.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }
    if (pillarsEl) {
      pillarsEl.innerHTML = DATA.about.pillars
        .map(
          (pillar) => `
          <article class="card">
            <h3 class="font-serif" style="font-size:1.18rem;color:var(--accent-cream);margin-bottom:0.4rem;">${escapeHtml(pillar.title)}</h3>
            <p style="font-size:0.92rem;color:var(--text-secondary);">${escapeHtml(pillar.detail)}</p>
          </article>`
        )
        .join("");
    }
    renderSkillsSection("about-skills-filters", "about-skills-grid");
  }

  function renderEducationContent(targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const edu = DATA.education;
    const pub = edu.publication;

    el.innerHTML = `
      <div class="card edu-card reveal is-visible" style="margin-bottom:1.5rem;">
        <div>
          <div class="edu-period">${escapeHtml(edu.period)}</div>
          <div class="font-mono" style="font-size:0.82rem;color:var(--text-secondary);margin-top:0.35rem;">${escapeHtml(edu.gpa)}</div>
        </div>
        <div>
          <h3 class="font-serif" style="font-size:1.45rem;margin-bottom:0.25rem;">${escapeHtml(edu.degree)}</h3>
          <p style="font-weight:600;color:var(--accent-cream);margin-bottom:0.85rem;">${escapeHtml(edu.institution)}</p>
          <p style="color:var(--text-secondary);margin-bottom:1rem;">${escapeHtml(edu.summary)}</p>
          <div class="tag-list">
            ${edu.focusAreas.map((area) => `<span class="tech-tag">${escapeHtml(area)}</span>`).join("")}
          </div>
        </div>
      </div>

      <article class="spotlight-card reveal is-visible">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.65rem;margin-bottom:0.75rem;">
          <span class="published-pill">Journal Publication Spotlight</span>
          <span class="font-mono" style="font-size:0.78rem;color:var(--accent-cream);">${escapeHtml(pub.journal)} · ${escapeHtml(pub.issue)}</span>
          <span class="category-badge" data-tone="research">${escapeHtml(pub.indexing)}</span>
        </div>
        <h3 class="font-serif" style="font-size:clamp(1.25rem,2.6vw,1.6rem);margin-bottom:0.6rem;">
          ${escapeHtml(pub.title)}
        </h3>
        <p style="color:var(--text-secondary);margin-bottom:1rem;font-size:0.95rem;">
          ${escapeHtml(pub.abstract)}
        </p>
        <div class="tag-list">
          ${pub.tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>
    `;
  }

  function initProjectsPage() {
    const filterEl = document.getElementById("projects-filter-bar");
    const searchEl = document.getElementById("projects-search-input");
    const countEl = document.getElementById("projects-count");
    const outputEl = document.getElementById("projects-archive-output");
    const viewTableBtn = document.getElementById("view-table-btn");
    const viewGridBtn = document.getElementById("view-grid-btn");
    if (!outputEl) return;

    const categories = ["All", "Mobile & Software", "Data & Analytics", "UI/UX Design", "Research & IoT"];
    let activeCategory = "All";
    let searchQuery = "";
    let viewMode = "table"; // Matches Project Archive sketch on desktop, stacks on mobile

    function getFilteredProjects() {
      return DATA.projects.filter((project) => {
        const matchesCat = activeCategory === "All" || project.filterCategory === activeCategory;
        if (!matchesCat) return false;
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        const haystack = [
          project.title,
          project.fullTitle,
          project.categoryLabel,
          project.summary,
          project.year,
          ...project.tech
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    function renderFilterPills() {
      if (!filterEl) return;
      filterEl.innerHTML = categories
        .map(
          (cat) =>
            `<button type="button" class="filter-pill ${cat === activeCategory ? "active" : ""}" data-proj-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
        )
        .join("");

      filterEl.querySelectorAll("[data-proj-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.projCat;
          renderFilterPills();
          renderProjectsList();
        });
      });
    }

    function renderProjectsList() {
      const items = getFilteredProjects();
      if (countEl) {
        countEl.textContent = `Showing ${items.length} of ${DATA.projects.length} projects`;
      }

      if (items.length === 0) {
        outputEl.innerHTML = `
          <div class="empty-state">
            <p style="font-family:var(--font-serif);font-size:1.2rem;color:var(--text-primary);margin-bottom:0.4rem;">No matching projects found</p>
            <p style="font-size:0.9rem;">Try clearing your search keyword or switching category filters.</p>
          </div>
        `;
        return;
      }

      if (viewMode === "grid") {
        outputEl.innerHTML = `<div class="grid-3">${items.map(createProjectCardHtml).join("")}</div>`;
        bindProjectModalTriggers(outputEl);
        return;
      }

      // Archive Table View (YEAR | PROJECT | CATEGORY | BUILT WITH | LINKS)
      const rowsHtml = items
        .map((project) => {
          const badge = project.publishedBadge
            ? `<div><span class="published-pill">${escapeHtml(project.publishedBadge)}</span></div>`
            : "";

          const githubLink = project.githubUrl
            ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="icon-btn-link" aria-label="GitHub repository for ${escapeHtml(project.title)}">${ICONS.github}</a>`
            : `<span class="font-mono" style="color:var(--text-secondary);padding:0 0.5rem;">—</span>`;

          const extLink = project.liveUrl
            ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="icon-btn-link" aria-label="External link for ${escapeHtml(project.title)}">${ICONS.external}</a>`
            : `<span class="font-mono" style="color:var(--text-secondary);padding:0 0.5rem;">—</span>`;

          return `
            <tr class="archive-row" tabindex="0" role="button" data-project-id="${escapeHtml(project.id)}" aria-label="Open details for ${escapeHtml(project.fullTitle || project.title)}">
              <td class="archive-cell-year">${escapeHtml(project.year)}</td>
              <td>
                ${badge}
                <div class="archive-project-title">${escapeHtml(project.fullTitle || project.title)}</div>
              </td>
              <td>
                <span class="category-badge" data-tone="${escapeHtml(project.tone)}">${escapeHtml(project.categoryLabel)}</span>
              </td>
              <td>
                <div class="tag-list">
                  ${project.tech.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
                </div>
              </td>
              <td>
                <div class="archive-links">
                  ${githubLink}
                  ${extLink}
                </div>
              </td>
            </tr>
          `;
        })
        .join("");

      outputEl.innerHTML = `
        <div class="archive-table-wrap">
          <table class="archive-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Project</th>
                <th>Category</th>
                <th>Built With</th>
                <th>Links</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      `;
      bindProjectModalTriggers(outputEl);
    }

    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim();
        renderProjectsList();
      });
    }

    if (viewTableBtn && viewGridBtn) {
      viewTableBtn.addEventListener("click", () => {
        viewMode = "table";
        viewTableBtn.classList.add("active");
        viewGridBtn.classList.remove("active");
        renderProjectsList();
      });
      viewGridBtn.addEventListener("click", () => {
        viewMode = "grid";
        viewGridBtn.classList.add("active");
        viewTableBtn.classList.remove("active");
        renderProjectsList();
      });
    }

    renderFilterPills();
    renderProjectsList();
  }

  function initContactsPage() {
    const infoEl = document.getElementById("contact-info-list");
    const formEl = document.getElementById("contact-form");
    const statusEl = document.getElementById("contact-form-status");

    if (infoEl) {
      // ── Rows: Email (mailto), Location (text only) ──────────────────────
      const detailRows = [
        {
          label: "Email",
          value: DATA.profile.email,
          href: `mailto:${DATA.profile.email}`,
          copyVal: DATA.profile.email,
          iconHtml: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`
        },
        {
          label: "Location",
          value: DATA.profile.location,
          href: "",
          copyVal: "",
          iconHtml: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`
        }
      ];

      // ── Social profile icon-buttons (GitHub, LinkedIn) ───────────────────
      const socialLinks = [
        {
          label: "GitHub",
          href: DATA.profile.githubUrl,
          iconHtml: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`
        },
        {
          label: "LinkedIn",
          href: DATA.profile.linkedinUrl,
          iconHtml: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`
        }
      ];

      // Build detail rows HTML
      const detailRowsHtml = detailRows.map((r) => {
        const valueMarkup = r.href
          ? `<a href="${escapeHtml(r.href)}" target="${r.href.startsWith("mailto") ? "_self" : "_blank"}" rel="noopener noreferrer" class="contact-value">${escapeHtml(r.value)}</a>`
          : `<span class="contact-value">${escapeHtml(r.value)}</span>`;
        const copyBtn = r.copyVal
          ? `<button type="button" class="copy-btn" data-copy-text="${escapeHtml(r.copyVal)}">${ICONS.copy} <span>Copy</span></button>`
          : "";
        return `
          <div class="contact-row">
            <div class="contact-row-left">
              <span class="contact-icon-box" aria-hidden="true">${r.iconHtml}</span>
              <div class="contact-text-stack">
                <span class="contact-label">${escapeHtml(r.label)}</span>
                ${valueMarkup}
              </div>
            </div>
            ${copyBtn}
          </div>`;
      }).join("");

      // Build social icon-buttons HTML
      const socialHtml = `
        <div class="contact-social-row">
          ${socialLinks.map((s) => `
            <a href="${escapeHtml(s.href)}" target="_blank" rel="noopener noreferrer"
               class="contact-social-btn" aria-label="${escapeHtml(s.label)} profile" title="${escapeHtml(s.label)}">
              ${s.iconHtml}
              <span class="contact-social-label">${escapeHtml(s.label)}</span>
            </a>`).join("")}
        </div>`;

      infoEl.innerHTML = detailRowsHtml + socialHtml;
    }

    if (formEl) {
      formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = document.getElementById("contact-name");
        const emailInput = document.getElementById("contact-email");
        const subjectInput = document.getElementById("contact-subject");
        const messageInput = document.getElementById("contact-message");

        const fields = [
          {
            input: nameInput,
            errId: "error-name",
            check: (v) => v.trim().length >= 2,
            msg: "Please enter your name (at least 2 characters)."
          },
          {
            input: emailInput,
            errId: "error-email",
            check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
            msg: "Please enter a valid email address."
          },
          {
            input: subjectInput,
            errId: "error-subject",
            check: (v) => v.trim().length >= 3,
            msg: "Please enter a brief subject."
          },
          {
            input: messageInput,
            errId: "error-message",
            check: (v) => v.trim().length >= 10,
            msg: "Please write a message (at least 10 characters)."
          }
        ];

        let valid = true;
        fields.forEach((f) => {
          const errEl = document.getElementById(f.errId);
          if (!f.check(f.input.value)) {
            valid = false;
            if (errEl) errEl.textContent = f.msg;
          } else {
            if (errEl) errEl.textContent = "";
          }
        });

        if (!valid) return;

        const mailtoHref = `mailto:${encodeURIComponent(DATA.profile.email)}?subject=${encodeURIComponent(
          `[Portfolio] ${subjectInput.value.trim()} — from ${nameInput.value.trim()}`
        )}&body=${encodeURIComponent(
          `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${messageInput.value.trim()}`
        )}`;

        if (statusEl) {
          statusEl.hidden = false;
          statusEl.innerHTML = `
            <strong>Message validated &amp; ready!</strong> Thank you, ${escapeHtml(nameInput.value.trim())}.
            Your inquiry has been prepared—<a href="${mailtoHref}" style="text-decoration:underline;color:var(--accent-cream);font-weight:600;">click here to open in your email client</a> or copy <code>${escapeHtml(DATA.profile.email)}</code>.
          `;
        }
        formEl.reset();
      });
    }
  }

  /* --------------------------------------------------------------------------
     5. GLOBAL COPY BUTTONS, CV TRIGGERS & SCROLL REVEAL
     -------------------------------------------------------------------------- */
  function bindGlobalUtilities() {
    document.addEventListener("click", (e) => {
      const cvBtn = e.target.closest("[data-open-cv]");
      if (cvBtn) {
        e.preventDefault();
        handleCvDownload();
        return;
      }

      const copyBtn = e.target.closest("[data-copy-text]");
      if (copyBtn) {
        const text = copyBtn.dataset.copyText;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showCopiedFeedback(copyBtn));
        } else {
          const temp = document.createElement("textarea");
          temp.value = text;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
          showCopiedFeedback(copyBtn);
        }
      }
    });
  }

  function showCopiedFeedback(btn) {
    const span = btn.querySelector("span");
    const original = span ? span.textContent : btn.textContent;
    if (span) span.textContent = "Copied!";
    else btn.textContent = "Copied!";
    setTimeout(() => {
      if (span) span.textContent = original;
      else btn.textContent = original;
    }, 1800);
  }

  function initScrollReveal() {
    // Mark all sections and standalone cards that don't already have .reveal
    document.querySelectorAll(
      "section.section, section.hero-section, .card:not(.reveal), .stat-card:not(.reveal), .spotlight-card:not(.reveal)"
    ).forEach((el) => {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
      }
    });

    const targets = document.querySelectorAll(".reveal");
    if (!targets.length || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((el) => {
      // Elements already in viewport on load should be visible immediately
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. BOOTSTRAP BY PAGE
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeaderAndDrawer();
    renderFooter();
    bindGlobalUtilities();

    const page = document.body.dataset.page || "home";
    if (page === "home") initHomePage();
    if (page === "about") initAboutPage();
    if (page === "projects") initProjectsPage();
    if (page === "education") renderEducationContent("education-page-container");
    if (page === "experience") renderExperienceSection("exp-filter-bar", "exp-timeline-list");
    if (page === "certificates") renderCertificatesSection("cert-filter-bar", "cert-grid");
    if (page === "contacts") initContactsPage();

    initScrollReveal();
  });
})();
