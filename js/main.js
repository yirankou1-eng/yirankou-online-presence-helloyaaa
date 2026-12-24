const siteData = window.SITE_DATA;

const $ = (selector, root = document) => root.querySelector(selector);

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderHero() {
  const actionsEl = $("#hero-actions");
  actionsEl.innerHTML = `
    <a class="btn btn-primary" href="${siteData.writingPlatforms[0].url}" target="_blank" rel="noopener noreferrer">
      DuYueDu (独阅读) ↗
    </a>
    <a class="btn btn-secondary" href="${siteData.writingPlatforms[1].url}" target="_blank" rel="noopener noreferrer">
      Douban Read (豆瓣阅读) ↗
    </a>
    <a class="btn btn-ghost" href="${siteData.profile.githubUrl}" target="_blank" rel="noopener noreferrer">
      GitHub ↗
    </a>
  `;

  const wishesEl = $("#wishes-list");
  wishesEl.innerHTML = siteData.profile.wishes
    .map((wish) => `<li>${escapeHtml(wish)}</li>`)
    .join("");
}

function renderPlatforms() {
  const container = $("#platforms-grid");
  container.innerHTML = siteData.writingPlatforms
    .map(
      (p) => `
      <article class="platform-card">
        <div>
          <div class="platform-top">
            <h3 class="platform-name">
              ${escapeHtml(p.nameEn)} <span class="zh-note">(${escapeHtml(p.nameZh)})</span>
            </h3>
            <span class="platform-handle">${escapeHtml(p.handleEn)} · ${escapeHtml(p.handleZh)}</span>
          </div>
          <p class="platform-note">${escapeHtml(p.note)}</p>
        </div>
        <a class="platform-link" href="${p.url}" target="_blank" rel="noopener noreferrer">
          Visit Author Profile →
        </a>
      </article>
    `
    )
    .join("");
}

function renderNovels() {
  const container = $("#novels-stack");
  container.innerHTML = siteData.novels
    .map((novel) => {
      const coverHtml = novel.cover
        ? `
          <figure class="novel-cover-wrap">
            <button
              type="button"
              class="novel-cover-btn"
              data-lightbox-src="${escapeHtml(novel.cover)}"
              data-lightbox-caption="${escapeHtml(novel.coverCaption)}"
              data-lightbox-meta="${escapeHtml(novel.titleEn)} · Cover"
            >
              <img src="${encodeURI(novel.cover)}" alt="${escapeHtml(novel.coverCaption)}" loading="lazy" />
            </button>
            <figcaption class="novel-cover-caption">${escapeHtml(novel.coverCaption)}</figcaption>
          </figure>
        `
        : "";

      const excerptParagraphs = novel.excerpt
        .map((para) => `<p>${escapeHtml(para)}</p>`)
        .join("");

      const isOpen = Boolean(novel.defaultOpenExcerpt);

      return `
        <article class="novel-card" id="novel-${novel.id}">
          <div class="novel-main ${novel.cover ? "" : "no-cover"}">
            ${coverHtml}
            <div>
              <div class="novel-meta-row">
                <span class="pill pill-platform">${escapeHtml(novel.platformName)}</span>
                <span class="pill">${escapeHtml(novel.status)}</span>
                ${novel.genres.map((g) => `<span class="pill">${escapeHtml(g)}</span>`).join("")}
              </div>

              <h4 class="novel-title">
                ${escapeHtml(novel.titleEn)} <span class="zh-note">(${escapeHtml(novel.titleZh)})</span>
              </h4>

              <blockquote class="novel-blurb">${escapeHtml(novel.blurb)}</blockquote>
              <p class="novel-overview">${escapeHtml(novel.overview)}</p>
              <p class="novel-status-note">${escapeHtml(novel.statusPlan)}</p>

              <div class="novel-actions">
                <a class="btn btn-primary" href="${novel.url}" target="_blank" rel="noopener noreferrer">
                  Read Full Work ↗
                </a>
                <button
                  type="button"
                  class="excerpt-toggle-btn"
                  data-excerpt-toggle="${novel.id}"
                  aria-expanded="${isOpen ? "true" : "false"}"
                >
                  ${isOpen ? "Hide Excerpt & Illustration" : "Read Excerpt & Illustration"}
                </button>
              </div>
            </div>
          </div>

          <div class="excerpt-panel" id="excerpt-${novel.id}" ${isOpen ? "" : "hidden"}>
            <div class="excerpt-text-box">
              <p class="excerpt-label">Translated Excerpt</p>
              <div class="excerpt-quote">${excerptParagraphs}</div>
            </div>

            <figure class="excerpt-illustration">
              <div class="excerpt-art-frame">
                <img
                  src="${encodeURI(novel.aiIllustration.src)}"
                  data-fallback-src="${novel.aiIllustration.fallbackSrc}"
                  alt="${escapeHtml(novel.aiIllustration.caption)} (AI-generated illustration)"
                  loading="lazy"
                />
              </div>
              <span class="ai-badge" title="This companion illustration was generated by AI based on the excerpt">
                ✦ AI-generated illustration
              </span>
              <figcaption class="excerpt-art-caption">
                ${escapeHtml(novel.aiIllustration.caption)}
              </figcaption>
            </figure>
          </div>
        </article>
      `;
    })
    .join("");

  // Gracefully switch AI illustration to bespoke SVG fallback if local JPG hasn't been placed yet
  container.querySelectorAll("img[data-fallback-src]").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "true";
      img.src = img.dataset.fallbackSrc;
    });
  });

  // Excerpt toggle buttons
  container.querySelectorAll("[data-excerpt-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.excerptToggle;
      const panel = $(`#excerpt-${id}`);
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
      btn.textContent = willOpen ? "Hide Excerpt & Illustration" : "Read Excerpt & Illustration";
    });
  });
}

function renderWritingPhotos() {
  const container = $("#writing-photos-grid");
  container.innerHTML = siteData.writingPhotos
    .map(
      (item) => `
      <figure class="photo-card">
        <button
          type="button"
          class="photo-card-btn"
          data-lightbox-src="${escapeHtml(item.src)}"
          data-lightbox-caption="${escapeHtml(item.caption)}"
          data-lightbox-meta="At the Desk · Writing Life"
        >
          <img src="${encodeURI(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
        </button>
        <figcaption>${escapeHtml(item.caption)}</figcaption>
      </figure>
    `
    )
    .join("");
}

function renderProjects() {
  const container = $("#projects-grid");
  container.innerHTML = siteData.githubProjects
    .map(
      (proj) => `
      <article class="project-card">
        <figure class="project-shot-wrap">
          <button
            type="button"
            class="project-shot-btn"
            data-lightbox-src="${escapeHtml(proj.screenshot)}"
            data-lightbox-caption="${escapeHtml(proj.screenshotCaption)}"
            data-lightbox-meta="${escapeHtml(proj.category)}"
          >
            <img src="${encodeURI(proj.screenshot)}" alt="${escapeHtml(proj.screenshotCaption)}" loading="lazy" />
          </button>
          <figcaption class="project-shot-caption">${escapeHtml(proj.screenshotCaption)}</figcaption>
        </figure>

        <div class="project-body">
          <div><span class="pill pill-code">${escapeHtml(proj.category)}</span></div>
          <h3 class="project-title">
            ${escapeHtml(proj.name)}${
              proj.nameZh ? ` <span class="zh-note">(${escapeHtml(proj.nameZh)})</span>` : ""
            }
          </h3>
          <p class="project-desc">${escapeHtml(proj.description)}</p>
          <div class="project-links">
            <a class="project-link" href="${proj.url}" target="_blank" rel="noopener noreferrer">
              Open Live App ↗
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderArtworks() {
  const container = $("#art-grid");
  container.innerHTML = siteData.artworks
    .map(
      (art) => `
      <figure class="art-card">
        <button
          type="button"
          class="art-btn"
          data-lightbox-src="${escapeHtml(art.src)}"
          data-lightbox-caption="${escapeHtml(art.title)}"
          data-lightbox-meta="${escapeHtml(art.medium)} · Previously Unpublished"
        >
          <img src="${encodeURI(art.src)}" alt="${escapeHtml(art.title)}" loading="lazy" />
        </button>
        <figcaption>
          <span class="art-title">${escapeHtml(art.title)}</span>
          <span class="art-medium">${escapeHtml(art.medium)}</span>
        </figcaption>
      </figure>
    `
    )
    .join("");
}

function renderSnapshots() {
  const strip = $("#snapshots-strip");
  strip.innerHTML = siteData.snapshots
    .map(
      (shot) => `
      <figure class="snapshot-card">
        <button
          type="button"
          class="snapshot-btn"
          data-lightbox-src="${escapeHtml(shot.src)}"
          data-lightbox-caption="${escapeHtml(shot.caption)}"
          data-lightbox-meta="Off the Page · Everyday Snapshot"
        >
          <img src="${encodeURI(shot.src)}" alt="${escapeHtml(shot.caption)}" loading="lazy" />
        </button>
        <figcaption>${escapeHtml(shot.caption)}</figcaption>
      </figure>
    `
    )
    .join("");

  $("#strip-prev")?.addEventListener("click", () => {
    strip.scrollBy({ left: -280, behavior: "smooth" });
  });

  $("#strip-next")?.addEventListener("click", () => {
    strip.scrollBy({ left: 280, behavior: "smooth" });
  });
}

function setupLightbox() {
  const modal = $("#lightbox");
  const imgEl = $("#lightbox-img");
  const captionEl = $("#lightbox-caption");
  const metaEl = $("#lightbox-meta");

  function openLightbox(src, caption, meta) {
    imgEl.src = encodeURI(src);
    imgEl.alt = caption || "";
    captionEl.textContent = caption || "";
    metaEl.textContent = meta || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    modal.hidden = true;
    imgEl.src = "";
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-lightbox-src]");
    if (trigger) {
      openLightbox(
        trigger.dataset.lightboxSrc,
        trigger.dataset.lightboxCaption,
        trigger.dataset.lightboxMeta
      );
      return;
    }

    if (event.target.closest("[data-close-lightbox]")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeLightbox();
    }
  });
}

function setupEmailCopy() {
  const toast = $("#toast");
  let timer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  document.querySelectorAll(".email-copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(email);
      }
    });
  });
}

function setupScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const sections = links
    .map((link) => $(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === activeId));
      });
    },
    { rootMargin: "-30% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

renderHero();
renderPlatforms();
renderNovels();
renderWritingPhotos();
renderProjects();
renderArtworks();
renderSnapshots();
setupLightbox();
setupEmailCopy();
setupScrollSpy();
