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
            <span class="brand-mark">${escapeHtml(DATA.profile.initials)}</span>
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
        <div class="footer-links">
          <a href="mailto:${escapeHtml(DATA.profile.email)}" class="footer-link">Email</a>
          <a href="${escapeHtml(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="footer-link">GitHub</a>
          <a href="${escapeHtml(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a>
          <a href="projects.html" class="footer-link">Archive</a>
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
          (group) => `
          <article class="card skill-group-card reveal is-visible">
            <div class="skill-group-meta">${escapeHtml(group.eyebrow)}</div>
            <h3>${escapeHtml(group.title)}</h3>
            <div class="tag-list">
              ${group.items.map((skill) => `<span class="tech-tag">${escapeHtml(skill)}</span>`).join("")}
            </div>
          </article>
        `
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

    if (greetingEl) greetingEl.textContent = DATA.profile.greeting;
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
        <a href="mailto:${escapeHtml(DATA.profile.email)}" class="btn btn-primary">Email Me</a>
        <button type="button" class="btn btn-secondary" data-copy-text="${escapeHtml(DATA.profile.email)}">${ICONS.copy} <span>Copy Email</span></button>
        <a href="${escapeHtml(DATA.profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${ICONS.github} <span>GitHub</span></a>
        <a href="${escapeHtml(DATA.profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${ICONS.external} <span>LinkedIn</span></a>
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
      const rows = [
        {
          label: "Email",
          value: DATA.profile.email,
          href: `mailto:${DATA.profile.email}`,
          copyVal: DATA.profile.email
        },
        {
          label: "LinkedIn",
          value: DATA.profile.linkedinHandle,
          href: DATA.profile.linkedinUrl,
          copyVal: DATA.profile.linkedinUrl
        },
        {
          label: "GitHub",
          value: DATA.profile.githubHandle,
          href: DATA.profile.githubUrl,
          copyVal: DATA.profile.githubUrl
        },
        {
          label: "Location",
          value: DATA.profile.location,
          href: "",
          copyVal: ""
        }
      ];

      infoEl.innerHTML = rows
        .map((r) => {
          const valueMarkup = r.href
            ? `<a href="${escapeHtml(r.href)}" target="_blank" rel="noopener noreferrer" class="contact-value" style="text-decoration:underline;text-underline-offset:4px;">${escapeHtml(r.value)}</a>`
            : `<span class="contact-value">${escapeHtml(r.value)}</span>`;

          const copyBtn = r.copyVal
            ? `<button type="button" class="copy-btn" data-copy-text="${escapeHtml(r.copyVal)}">${ICONS.copy} <span>Copy</span></button>`
            : "";

          return `
            <div class="contact-row">
              <div>
                <div class="contact-label">${escapeHtml(r.label)}</div>
                ${valueMarkup}
              </div>
              ${copyBtn}
            </div>
          `;
        })
        .join("");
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
      { threshold: 0.08 }
    );
    targets.forEach((el) => observer.observe(el));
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
