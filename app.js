/* ==========================================================================
   CYBER-AURORA GLASS PORTFOLIO — APPLICATION LOGIC
   Includes: Theme Controller, Structured Data Arrays, Certificates & Activities
   Renderers, PDF.js Thumbnails, Dossier Modal, and Unified 2-in-1 Viewer
   ========================================================================== */

const CERTIFICATES_DATA = [
  {
    title: 'Digital Safety and Security Awareness',
    type: 'Completion',
    date: 'Oct 30, 2026',
    issuer: 'Cisco Networking Academy',
    file: 'assets/Digital_Safety_and_Security_Awareness_certificate_jothampahamutang-gmail-com_c1040433-9e94-4231-b324-2a66ebd8610f.pdf'
  },
  {
    title: 'Digital Awareness',
    type: 'Completion',
    date: 'Oct 30, 2026',
    issuer: 'Cisco Networking Academy',
    file: 'assets/Digital_Awareness_certificate_jothampahamutang-gmail-com_d43085db-1694-435f-b23f-53e635107b74.pdf'
  },
  {
    title: 'Create Digital Content, Communicate and Collaborate Online',
    type: 'Completion',
    date: 'Oct 29, 2026',
    issuer: 'Cisco Networking Academy',
    file: 'assets/Create_Digital_Content-_Communicate_and_Collaborate_Online_certificate_jothampahamutang-gmail-com_57f14299-8192-4c64-a5e3-0cabd3ee1499.pdf'
  },
  {
    title: 'Exploring IoT with Cisco Packet Tracer',
    type: 'Completion',
    date: 'Oct 26, 2026',
    issuer: 'Cisco Networking Academy',
    file: 'assets/Exploring_IoT_with_Cisco_Packet_Tracer_certificate_jothampahamutang-gmail-com_18fe12d7-34b7-463a-bc01-4d18a6729889.pdf'
  },
  {
    title: 'Building Your IT Career',
    type: 'Participation',
    date: 'Oct 13, 2026',
    issuer: 'J.H. Cerilles State College',
    file: 'assets/Building Your IT Career.pdf'
  },
  {
    title: 'Exploring Networking with Cisco Packet Tracer',
    type: 'Completion',
    date: 'Oct 01, 2026',
    issuer: 'Cisco Networking Academy',
    file: 'assets/Exploring_Networking_with_Cisco_Packet_Tracer_certificate_jothampahamutang-gmail-com_df5c20b6-c2e3-4b03-941d-37c131ce1f89.pdf'
  },
  {
    title: 'Getting Started with Cisco Packet Tracer',
    type: 'Completion',
    date: 'Oct 01, 2026',
    issuer: 'Cisco Networking Academy',
    file: 'assets/Getting_Started_with_Cisco_Packet_Tracer_certificate_jothampahamutang-gmail-com_6936c81f-2ccb-4075-8a18-d6236e92821c.pdf'
  },
  {
    title: 'AI Power User Launchpad',
    type: 'Completion',
    date: 'Oct 01, 2026',
    issuer: 'Cisco Networking Academy',
    file: 'assets/AI_Power_User_Launchpad_certificate_jothampahamutang-gmail-com_ae19cad3-9650-46df-965d-1c1fe6a3f0a7.pdf'
  },
  {
    title: 'Introduction to Modern AI',
    type: 'Completion',
    date: 'Sep 30, 2026',
    issuer: 'DICT-ITU · Cisco NetAcad',
    file: 'assets/Introduction_to_Modern_AI_certificate_jothampahamutang-gmail-com_b357a4f7-a16b-4f14-b326-04b91c0186e4.pdf'
  },
  {
    title: 'Soft Skills Seminar',
    type: 'Participation',
    date: 'Sep 25, 2026',
    issuer: 'J.H. Cerilles State College',
    file: 'assets/Certificate_of_Participation Soft Skill.pdf'
  },
  {
    title: 'Introduction to Cybersecurity',
    type: 'Completion',
    date: 'Sep 20, 2026',
    issuer: 'DICT-ITU · Cisco NetAcad',
    file: 'assets/Introduction_to_Cybersecurity_certificate_jothampahamutang-gmail-com_11389c1a-d37b-4293-bcb0-6183dee0b600.pdf'
  },
  {
    title: 'Introduction to AI Literacy and Responsible Use',
    type: 'Completion',
    date: 'Sep 14, 2026',
    issuer: 'CHED · Mapúa University',
    file: 'assets/ClassOf2026__issued (2).pdf'
  },
  {
    title: 'Computer Hardware Basics',
    type: 'Completion',
    date: 'Sep 13, 2026',
    issuer: 'Cisco Networking Academy',
    file: 'assets/ComputerHardwareBasicsUpdate20260913-20-ods0vt.pdf'
  }
];

const ACTIVITIES_DATA = [
  {
    title: 'Application Letter',
    format: 'PDF',
    category: 'Career Document',
    date: 'Sep 25, 2026',
    summary: 'Formal application letter for a Data Encoder role highlighting BSIT training and two years of PNP documentation experience.',
    file: 'assets/Application Letter.pdf'
  },
  {
    title: 'Becoming a Professional IT Practitioner',
    format: 'DOCX',
    category: 'Reflection Paper',
    date: 'Academic Essay',
    summary: 'Exploring professionalism in Information Technology through ethical conduct, teamwork, and continuous technical growth.',
    file: 'assets/Becoming a Professional IT Practitioner.docx'
  },
  {
    title: 'Building Your IT Career Reflection',
    format: 'DOCX',
    category: 'Seminar Reflection',
    date: 'Oct 2026',
    summary: 'Reflections on cloud computing models (IaaS, PaaS, SaaS), Microsoft Azure certifications, and career readiness.',
    file: 'assets/Building Your IT Career Reflection.docx'
  },
  {
    title: 'Building Your IT Career',
    format: 'PDF',
    category: 'Seminar Credential',
    date: 'Oct 13, 2026',
    summary: 'Official JHCSC School of Computing Studies participation document on Microsoft cloud computing career opportunities.',
    file: 'assets/Building Your IT Career.pdf'
  },
  {
    title: 'Introduction to AI Literacy and Responsible Use',
    format: 'DOCX',
    category: 'Course Reflection',
    date: 'Sep 2026',
    summary: 'Key takeaways on artificial intelligence fundamentals, prompt literacy, verification habits, and responsible digital use.',
    file: 'assets/Introduction to AI Literacy and Responsible Use.docx'
  },
  {
    title: 'Reflection Paper: Building Your IT Career',
    format: 'PDF',
    category: 'Reflection Paper',
    date: 'Oct 2026',
    summary: 'Formatted PDF edition detailing long-term goals in cloud engineering, Microsoft certification prep, and technical mastery.',
    file: 'assets/Reflection Paper Build Your IT Career.pdf'
  },
  {
    title: 'Reflection Paper on Learning Soft Skills',
    format: 'DOCX',
    category: 'Seminar Reflection',
    date: 'Sep 25, 2026',
    summary: 'Insights from the JHCSC Soft Skills Seminar on communication, adaptability, collaboration, and workplace readiness.',
    file: 'assets/Reflection Paper on Learning Soft Skills.docx'
  }
];

const DOSSIER_MODALS = {
  about: {
    title: 'About Me',
    html: `
      <table class="dossier-table">
        <tbody>
          <tr><th scope="row">Name</th><td>Jotham L. Pahamutang</td></tr>
          <tr><th scope="row">Gender</th><td>Male</td></tr>
          <tr><th scope="row">Age</th><td>21</td></tr>
          <tr><th scope="row">Birthdate</th><td>April 21, 2005</td></tr>
          <tr><th scope="row">School</th><td>J.H. Cerilles State College</td></tr>
          <tr><th scope="row">Course &amp; Year</th><td>Bachelor of Science in Information Technology – 4th Year</td></tr>
          <tr><th scope="row">Address</th><td>Dalapan, Guipos, Zamboanga del Sur</td></tr>
        </tbody>
      </table>
    `
  },
  hobbies: {
    title: 'Hobbies & Favorites',
    html: `
      <table class="dossier-table">
        <tbody>
          <tr><th scope="row">Hobbies</th><td>Gaming, Listening to Music, Basketball &amp; Volleyball, Coffee Lover</td></tr>
          <tr><th scope="row">Passionate About</th><td>Online Games</td></tr>
          <tr><th scope="row">Favorite Sport</th><td>Basketball</td></tr>
          <tr><th scope="row">Favorite Food</th><td>Chicken Sandwich</td></tr>
          <tr><th scope="row">Favorite Music</th><td>Totoong Tayo by Jin DC</td></tr>
          <tr><th scope="row">Favorite Color</th><td>White &amp; Black</td></tr>
          <tr><th scope="row">Favorite Drink</th><td>Iced Americano</td></tr>
          <tr><th scope="row">Favorite Anime</th><td>Bleach</td></tr>
          <tr><th scope="row">Favorite Game</th><td>Mobile Legends</td></tr>
          <tr><th scope="row">Favorite Fruit</th><td>Watermelon</td></tr>
          <tr><th scope="row">Favorite Pet</th><td>Cat</td></tr>
        </tbody>
      </table>
    `
  },
  contact: {
    title: 'Contact Information',
    html: `
      <table class="dossier-table">
        <tbody>
          <tr>
            <th scope="row">Email</th>
            <td><a class="dossier-link" href="mailto:jothampahamutang@gmail.com">jothampahamutang@gmail.com</a></td>
          </tr>
          <tr>
            <th scope="row">Phone</th>
            <td><a class="dossier-link" href="tel:09071760408">09071760408</a></td>
          </tr>
          <tr>
            <th scope="row">Address</th>
            <td>Dalapan, Guipos, Zamboanga del Sur, Philippines</td>
          </tr>
        </tbody>
      </table>
    `
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const THEME_STORAGE_KEY = 'portfolio-theme';

  const escapeHtml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const getFileName = (filePath) => {
    const clean = String(filePath || '').split('?')[0].split('#')[0];
    return clean.split('/').pop() || 'document';
  };

  const getFileExt = (filePath) => {
    const name = getFileName(filePath);
    const idx = name.lastIndexOf('.');
    return idx >= 0 ? name.slice(idx + 1).toLowerCase() : '';
  };

  const refreshIcons = () => {
    if (typeof window.lucide !== 'undefined') {
      window.lucide.createIcons();
    }
  };

  const configurePdfWorker = () => {
    if (typeof window.pdfjsLib === 'undefined') return false;
    try {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    } catch (err) {
      console.warn('PDF.js worker initialization warning:', err);
    }
    return true;
  };

  /* ------------------------------------------------------------------------
     1. THEME CONTROLLER (Deep Space Dark Default + Arctic Light Toggle)
     ------------------------------------------------------------------------ */
  const initThemeController = () => {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const iconBox = toggleBtn ? toggleBtn.querySelector('.rail-icon-box') : null;
    const labelEl = document.getElementById('theme-toggle-label');

    const applyTheme = (theme) => {
      const next = theme === 'light' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (err) {
        console.warn('Theme persistence skipped:', err);
      }

      if (iconBox) {
        iconBox.innerHTML = `<i data-lucide="${next === 'light' ? 'moon' : 'sun'}" id="theme-toggle-icon"></i>`;
      }
      if (labelEl) {
        labelEl.textContent = next === 'light' ? 'Deep Space' : 'Arctic Light';
      }
      if (toggleBtn) {
        toggleBtn.setAttribute(
          'aria-label',
          next === 'light' ? 'Switch to Deep Space Dark Mode' : 'Switch to Arctic Light Mode'
        );
      }
      refreshIcons();
    };

    const initialTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    applyTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
        applyTheme(current === 'light' ? 'dark' : 'light');
      });
    }
  };

  /* ------------------------------------------------------------------------
     2. CERTIFICATES GRID RENDERER, LIVE SEARCH & PDF.JS THUMBNAILS
     ------------------------------------------------------------------------ */
  const initCertificatesPage = () => {
    const grid = document.getElementById('cert-grid');
    if (!grid) return;

    const searchInput = document.getElementById('cert-search-input');
    const searchClear = document.getElementById('cert-search-clear');
    const countBadge = document.getElementById('cert-count-badge');
    const emptyState = document.getElementById('cert-empty-state');

    const cardsFragment = document.createDocumentFragment();
    const cardEntries = [];

    CERTIFICATES_DATA.forEach((cert, index) => {
      const isParticipation = cert.type.toLowerCase() === 'participation';
      const fileUrl = encodeURI(cert.file);
      const fileName = getFileName(cert.file);

      const card = document.createElement('article');
      card.className = 'cert-card';
      card.dataset.search = `${cert.title} ${cert.type} ${cert.date} ${cert.issuer}`.toLowerCase();

      card.innerHTML = `
        <div
          class="cert-thumb-stage"
          role="button"
          tabindex="0"
          data-preview-file="${escapeHtml(cert.file)}"
          data-preview-title="${escapeHtml(cert.title)}"
          aria-label="Preview ${escapeHtml(cert.title)}"
        >
          <div class="cert-skeleton" aria-hidden="true"></div>
          <canvas class="cert-thumb-canvas" aria-label="${escapeHtml(cert.title)} preview"></canvas>
        </div>
        <div class="cert-divider" aria-hidden="true"></div>
        <div class="cert-body">
          <div class="cert-meta-row">
            <span class="cert-type-badge ${isParticipation ? 'is-participation' : ''}">${escapeHtml(cert.type)}</span>
            <span class="cert-date">
              <i data-lucide="calendar"></i>
              <span>${escapeHtml(cert.date)}</span>
            </span>
          </div>
          <h2 class="cert-title" title="${escapeHtml(cert.title)}">${escapeHtml(cert.title)}</h2>
          <div class="cert-issuer">
            <i data-lucide="badge-check"></i>
            <span>${escapeHtml(cert.issuer)}</span>
          </div>
          <div class="cert-footer">
            <button
              type="button"
              class="cert-preview-btn"
              data-preview-file="${escapeHtml(cert.file)}"
              data-preview-title="${escapeHtml(cert.title)}"
            >
              <i data-lucide="eye"></i>
              <span>Preview</span>
            </button>
            <a
              href="${escapeHtml(fileUrl)}"
              download="${escapeHtml(fileName)}"
              class="cert-download-btn"
              aria-label="Download ${escapeHtml(cert.title)}"
              title="Download ${escapeHtml(cert.title)}"
            >
              <i data-lucide="download"></i>
            </a>
          </div>
        </div>
      `;

      const thumbStage = card.querySelector('.cert-thumb-stage');
      thumbStage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openViewer(cert.file, cert.title);
        }
      });

      cardsFragment.appendChild(card);
      cardEntries.push({ card, cert, index });
    });

    grid.appendChild(cardsFragment);
    refreshIcons();

    // Live Search (toggles .is-hidden so rendered canvases never flicker)
    const applySearchFilter = () => {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      let visibleCount = 0;

      cardEntries.forEach(({ card }) => {
        const matches = !query || card.dataset.search.includes(query);
        card.classList.toggle('is-hidden', !matches);
        if (matches) visibleCount++;
      });

      if (countBadge) {
        countBadge.textContent = query
          ? `${visibleCount} of ${CERTIFICATES_DATA.length} Shown`
          : `${CERTIFICATES_DATA.length} Certificates`;
      }
      if (searchClear) {
        searchClear.classList.toggle('is-hidden', query.length === 0);
      }
      if (emptyState) {
        emptyState.classList.toggle('is-hidden', visibleCount > 0);
      }
    };

    if (searchInput) {
      searchInput.addEventListener('input', applySearchFilter);
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        applySearchFilter();
        searchInput.focus();
      });
    }

    // PDF.js Thumbnail Renderer
    const showThumbFallback = (skeletonEl) => {
      if (!skeletonEl) return;
      skeletonEl.innerHTML = `
        <div class="cert-thumb-fallback">
          <i data-lucide="award"></i>
          <span>PDF Credential</span>
        </div>
      `;
      refreshIcons();
    };

    const renderThumb = (card, cert) => {
      if (card.dataset.thumbLoaded === '1') return;
      card.dataset.thumbLoaded = '1';

      const stage = card.querySelector('.cert-thumb-stage');
      const canvas = card.querySelector('.cert-thumb-canvas');
      const skeleton = card.querySelector('.cert-skeleton');

      if (!configurePdfWorker() || !canvas) {
        showThumbFallback(skeleton);
        return;
      }

      const safetyTimer = setTimeout(() => showThumbFallback(skeleton), 9000);

      window.pdfjsLib.getDocument(encodeURI(cert.file)).promise
        .then((pdf) => pdf.getPage(1))
        .then((page) => {
          const baseVp = page.getViewport({ scale: 1 });
          const targetWidth = (stage && stage.clientWidth ? stage.clientWidth : 340) * 1.5;
          const scale = Math.min(Math.max(targetWidth / baseVp.width, 0.7), 2.0);
          const viewport = page.getViewport({ scale });

          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          const ctx = canvas.getContext('2d', { alpha: false });

          return page.render({ canvasContext: ctx, viewport }).promise;
        })
        .then(() => {
          clearTimeout(safetyTimer);
          if (skeleton) skeleton.style.display = 'none';
          canvas.style.opacity = '1';
        })
        .catch((err) => {
          clearTimeout(safetyTimer);
          console.warn('Certificate thumbnail failed:', cert.file, err);
          showThumbFallback(skeleton);
        });
    };

    const bootThumbnails = (retries = 10) => {
      if (!configurePdfWorker() && retries > 0) {
        setTimeout(() => bootThumbnails(retries - 1), 220);
        return;
      }

      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const targetCard = entry.target;
            const match = cardEntries.find((item) => item.card === targetCard);
            if (match) {
              setTimeout(() => renderThumb(match.card, match.cert), (match.index % 6) * 45);
            }
            obs.unobserve(targetCard);
          });
        }, { rootMargin: '220px 0px' });

        cardEntries.forEach(({ card }) => observer.observe(card));
      } else {
        cardEntries.forEach(({ card, cert, index }) => {
          setTimeout(() => renderThumb(card, cert), index * 70);
        });
      }
    };

    bootThumbnails();
  };

  /* ------------------------------------------------------------------------
     3. ACTIVITIES 2-COLUMN GRID RENDERER (No Filter Pills)
     ------------------------------------------------------------------------ */
  const initActivitiesPage = () => {
    const grid = document.getElementById('activities-grid');
    if (!grid) return;

    const countBadge = document.getElementById('activities-count-badge');
    if (countBadge) {
      countBadge.textContent = `${ACTIVITIES_DATA.length} Documents`;
    }

    const fragment = document.createDocumentFragment();

    ACTIVITIES_DATA.forEach((doc) => {
      const isDocx = doc.format.toUpperCase() === 'DOCX';
      const fileUrl = encodeURI(doc.file);
      const fileName = getFileName(doc.file);

      const card = document.createElement('article');
      card.className = 'activity-card';
      card.innerHTML = `
        <div class="activity-top-row">
          <span class="file-type-badge ${isDocx ? 'is-docx' : 'is-pdf'}">
            <i data-lucide="${isDocx ? 'file-text' : 'file-badge'}"></i>
            <span>.${escapeHtml(doc.format)}</span>
          </span>
          <span class="activity-meta-date">
            <i data-lucide="calendar"></i>
            <span>${escapeHtml(doc.date)}</span>
          </span>
        </div>

        <h2 class="activity-title">${escapeHtml(doc.title)}</h2>
        <p class="activity-summary">${escapeHtml(doc.summary)}</p>

        <div class="activity-category-line">
          <i data-lucide="folder-kanban"></i>
          <span>${escapeHtml(doc.category)}</span>
        </div>

        <div class="activity-footer">
          <button
            type="button"
            class="cert-preview-btn"
            data-preview-file="${escapeHtml(doc.file)}"
            data-preview-title="${escapeHtml(doc.title)}"
          >
            <i data-lucide="eye"></i>
            <span>Preview</span>
          </button>
          <a
            href="${escapeHtml(fileUrl)}"
            download="${escapeHtml(fileName)}"
            class="cert-download-btn"
            aria-label="Download ${escapeHtml(doc.title)}"
            title="Download ${escapeHtml(doc.title)}"
          >
            <i data-lucide="download"></i>
          </a>
        </div>
      `;

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
    refreshIcons();
  };

  /* ------------------------------------------------------------------------
     4. PERSONAL DOSSIER MODAL (index.html)
     ------------------------------------------------------------------------ */
  const initInfoModal = () => {
    const infoModal = document.getElementById('info-modal');
    const infoTitle = document.getElementById('info-modal-title');
    const infoBody = document.getElementById('info-modal-body');
    const infoClose = document.getElementById('info-modal-close');
    const triggers = document.querySelectorAll('[data-info-key]');

    if (!infoModal || !infoTitle || !infoBody || !triggers.length) return;

    const closeInfo = () => {
      infoModal.classList.remove('active');
      document.body.style.overflow = '';
    };

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-info-key');
        const payload = DOSSIER_MODALS[key];
        if (!payload) return;
        infoTitle.textContent = payload.title;
        infoBody.innerHTML = payload.html;
        infoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    if (infoClose) infoClose.addEventListener('click', closeInfo);
    infoModal.addEventListener('click', (e) => {
      if (e.target === infoModal) closeInfo();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && infoModal.classList.contains('active')) {
        closeInfo();
      }
    });
  };

  /* ------------------------------------------------------------------------
     5. UNIFIED 2-IN-1 MODAL VIEWER (PDF.js + docx-preview)
     ------------------------------------------------------------------------ */
  const viewerModal = document.getElementById('viewer-modal');
  const viewerTitle = document.getElementById('viewer-title');
  const viewerFormatPill = document.getElementById('viewer-format-pill');
  const viewerPagePill = document.getElementById('viewer-page-pill');
  const viewerDownloadBtn = document.getElementById('viewer-download-btn');
  const viewerCloseBtn = document.getElementById('viewer-close-btn');
  const viewerStage = document.getElementById('viewer-stage');
  const viewerCanvasWrap = document.getElementById('viewer-canvas-wrap');
  const viewerContent = document.getElementById('viewer-content');
  const zoomOutBtn = document.getElementById('viewer-zoom-out');
  const zoomInBtn = document.getElementById('viewer-zoom-in');
  const zoomResetBtn = document.getElementById('viewer-zoom-reset');
  const zoomReadout = document.getElementById('viewer-zoom-readout');

  const ZOOM_LEVELS = [0.5, 0.75, 0.9, 1.0, 1.15, 1.3, 1.5, 1.75, 2.0];
  let zoomIdx = 3;
  let viewerRequestId = 0;
  let activePageObserver = null;

  const applyViewerZoom = () => {
    const scale = ZOOM_LEVELS[zoomIdx];
    if (viewerCanvasWrap) {
      viewerCanvasWrap.style.transform = scale === 1 ? 'none' : `scale(${scale})`;
    }
    if (zoomReadout) {
      zoomReadout.textContent = `${Math.round(scale * 100)}%`;
    }
  };

  const resetPageTracking = () => {
    if (activePageObserver) {
      activePageObserver.disconnect();
      activePageObserver = null;
    }
    if (viewerPagePill) {
      viewerPagePill.style.display = 'none';
      viewerPagePill.textContent = 'Page 1 / 1';
    }
  };

  const observeRenderedPages = (elements) => {
    if (!viewerPagePill || !viewerStage || !elements || elements.length <= 1) return;
    const total = elements.length;
    viewerPagePill.style.display = 'inline-flex';
    viewerPagePill.textContent = `Page 1 / ${total}`;

    if (!('IntersectionObserver' in window)) return;

    activePageObserver = new IntersectionObserver((entries) => {
      let best = null;
      entries.forEach((entry) => {
        if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
          best = entry;
        }
      });
      if (best) {
        const idx = Array.from(elements).indexOf(best.target) + 1;
        if (idx > 0) viewerPagePill.textContent = `Page ${idx} / ${total}`;
      }
    }, { root: viewerStage, threshold: [0.15, 0.4, 0.7] });

    Array.from(elements).forEach((el) => activePageObserver.observe(el));
  };

  const showViewerLoader = (label) => {
    if (!viewerContent) return;
    viewerContent.innerHTML = `
      <div class="viewer-loader">
        <div class="viewer-spinner" aria-hidden="true"></div>
        <span class="viewer-loader-text">${escapeHtml(label)}</span>
      </div>
    `;
  };

  const showViewerError = (heading, detail) => {
    if (!viewerContent) return;
    viewerContent.innerHTML = `
      <div class="viewer-error">
        <div class="viewer-error-icon">
          <i data-lucide="alert-triangle"></i>
        </div>
        <h4>${escapeHtml(heading)}</h4>
        <p>Use the Download button in the toolbar above to save and view the original file locally.</p>
        ${detail ? `<span class="viewer-error-detail">${escapeHtml(detail)}</span>` : ''}
      </div>
    `;
    refreshIcons();
  };

  const renderPdfDocument = (filePath, title, reqId) => {
    const encodedUrl = encodeURI(filePath);
    if (!configurePdfWorker()) {
      viewerContent.innerHTML = `<iframe class="viewer-pdf-fallback" src="${escapeHtml(encodedUrl)}#toolbar=0" title="${escapeHtml(title)}"></iframe>`;
      return;
    }

    window.pdfjsLib.getDocument(encodedUrl).promise
      .then((pdf) => {
        if (reqId !== viewerRequestId) return null;
        const totalPages = pdf.numPages;

        const stack = document.createElement('div');
        stack.className = 'viewer-pdf-pages viewer-fade-in';
        viewerContent.innerHTML = '';
        viewerContent.appendChild(stack);

        const pageNodes = [];
        let renderChain = Promise.resolve();

        for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
          renderChain = renderChain.then(() => {
            if (reqId !== viewerRequestId) return null;
            return pdf.getPage(pageNum).then((page) => {
              if (reqId !== viewerRequestId) return;
              const viewport = page.getViewport({ scale: 1.75 });
              const pageWrap = document.createElement('div');
              pageWrap.className = 'viewer-pdf-page';

              const canvas = document.createElement('canvas');
              canvas.width = Math.floor(viewport.width);
              canvas.height = Math.floor(viewport.height);

              pageWrap.appendChild(canvas);
              stack.appendChild(pageWrap);
              pageNodes.push(pageWrap);

              const ctx = canvas.getContext('2d', { alpha: false });
              return page.render({ canvasContext: ctx, viewport }).promise;
            });
          });
        }

        return renderChain.then(() => {
          if (reqId === viewerRequestId) {
            observeRenderedPages(pageNodes);
          }
        });
      })
      .catch((err) => {
        if (reqId !== viewerRequestId) return;
        console.warn('PDF.js viewer fallback triggered:', err);
        viewerContent.innerHTML = `<iframe class="viewer-pdf-fallback" src="${escapeHtml(encodedUrl)}#toolbar=0" title="${escapeHtml(title)}"></iframe>`;
      });
  };

  const renderDocxDocument = (filePath, reqId) => {
    if (typeof window.docx === 'undefined' || typeof window.docx.renderAsync !== 'function') {
      showViewerError('DOCX renderer library is not loaded.', 'Ensure js/jszip.min.js and js/docx-preview.min.js are accessible.');
      return;
    }

    fetch(encodeURI(filePath))
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buffer) => {
        if (reqId !== viewerRequestId) return null;
        const host = document.createElement('div');
        host.className = 'viewer-docx-host viewer-fade-in';
        viewerContent.innerHTML = '';
        viewerContent.appendChild(host);

        return window.docx.renderAsync(buffer, host, null, {
          ignoreLastRenderedPageBreak: false,
          breakPages: true,
          ignoreWidth: false,
          ignoreHeight: false
        }).then(() => host);
      })
      .then((host) => {
        if (!host || reqId !== viewerRequestId) return;
        const sections = host.querySelectorAll('section.docx, section');
        observeRenderedPages(sections);
      })
      .catch((err) => {
        if (reqId !== viewerRequestId) return;
        console.error('DOCX preview error:', err);
        showViewerError('Unable to render Word document in browser.', err.message || String(err));
      });
  };

  const openViewer = (filePath, title) => {
    if (!viewerModal || !viewerContent || !filePath) return;

    viewerRequestId += 1;
    const reqId = viewerRequestId;
    const ext = getFileExt(filePath);
    const fileName = getFileName(filePath);

    resetPageTracking();
    zoomIdx = 3;
    applyViewerZoom();

    if (viewerTitle) viewerTitle.textContent = title || fileName;
    if (viewerFormatPill) viewerFormatPill.textContent = ext ? ext.toUpperCase() : 'FILE';
    if (viewerDownloadBtn) {
      viewerDownloadBtn.href = encodeURI(filePath);
      viewerDownloadBtn.setAttribute('download', fileName);
    }
    if (viewerStage) viewerStage.scrollTop = 0;

    viewerModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (ext === 'pdf') {
      showViewerLoader('Rendering PDF document...');
      renderPdfDocument(filePath, title || fileName, reqId);
    } else if (ext === 'docx' || ext === 'doc') {
      showViewerLoader('Formatting Word document...');
      renderDocxDocument(filePath, reqId);
    } else {
      showViewerError('Unsupported preview format.', `File extension: .${ext || 'unknown'}`);
    }
  };

  const closeViewer = () => {
    if (!viewerModal) return;
    viewerRequestId += 1;
    viewerModal.classList.remove('active');
    document.body.style.overflow = '';
    resetPageTracking();
    if (viewerContent) viewerContent.innerHTML = '';
  };

  const initUnifiedViewer = () => {
    if (!viewerModal) return;

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-preview-file]');
      if (!trigger) return;
      e.preventDefault();
      openViewer(
        trigger.getAttribute('data-preview-file'),
        trigger.getAttribute('data-preview-title')
      );
    });

    if (viewerCloseBtn) viewerCloseBtn.addEventListener('click', closeViewer);
    viewerModal.addEventListener('click', (e) => {
      if (e.target === viewerModal) closeViewer();
    });

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        if (zoomIdx < ZOOM_LEVELS.length - 1) {
          zoomIdx += 1;
          applyViewerZoom();
        }
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        if (zoomIdx > 0) {
          zoomIdx -= 1;
          applyViewerZoom();
        }
      });
    }
    if (zoomResetBtn) {
      zoomResetBtn.addEventListener('click', () => {
        zoomIdx = 3;
        applyViewerZoom();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!viewerModal.classList.contains('active')) return;
      if (e.key === 'Escape') {
        closeViewer();
      } else if (e.key === '+' || e.key === '=') {
        if (zoomIdx < ZOOM_LEVELS.length - 1) {
          zoomIdx += 1;
          applyViewerZoom();
        }
      } else if (e.key === '-') {
        if (zoomIdx > 0) {
          zoomIdx -= 1;
          applyViewerZoom();
        }
      } else if (e.key === '0') {
        zoomIdx = 3;
        applyViewerZoom();
      }
    });
  };

  /* ------------------------------------------------------------------------
     BOOT APPLICATION
     ------------------------------------------------------------------------ */
  initThemeController();
  initCertificatesPage();
  initActivitiesPage();
  initInfoModal();
  initUnifiedViewer();
  refreshIcons();
});
