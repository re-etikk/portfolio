/* ==========================================================================
   Ritik Kumar — GPU-Composited GSAP 3.15.1 Choreography + Live Embed Engine
   Features:
   - Hero reveal + SVG connector stroke-draw + gentle floating orbit parallax
   - Rotating circular stamp + scrubbed word-by-word reveals
   - Stacking sticky service cards with solid depth scale (no ghost bleed)
   - Animated count-up metrics on scroll
   - One-click live interactive iframes for ReDo Owner & Customer portals
   - GSAP Flip category filtering on project grid
   - Magnetic desktop CTAs + lightweight "VIEW" hover badge
   - Fullscreen overlay wipe + FAQ accordion + live FormSubmit.co dispatch
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const prefersReduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Sticky Nav Scroll State ---------- */
  const nav = document.querySelector(".site-nav");
  if (nav) {
    const syncNav = () => nav.classList.toggle("is-scrolled", window.scrollY > 28);
    syncNav();
    window.addEventListener("scroll", syncNav, { passive: true });
  }

  /* ---------- 2. Fullscreen Dark Overlay Menu ---------- */
  const menuOverlay = document.getElementById("menuOverlay");
  const openBtn = document.getElementById("menuOpenBtn");
  const closeBtn = document.getElementById("menuCloseBtn");

  function setMenu(open) {
    if (!menuOverlay) return;
    menuOverlay.classList.toggle("is-open", open);
    menuOverlay.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    if (openBtn) openBtn.setAttribute("aria-expanded", String(open));

    if (open && window.gsap && !prefersReduced()) {
      gsap.fromTo(
        ".menu-overlay__link",
        { y: 34, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.48, stagger: 0.045, ease: "power3.out", delay: 0.08, overwrite: "auto" }
      );
    }
    if (open && closeBtn) closeBtn.focus();
  }

  if (openBtn) openBtn.addEventListener("click", () => setMenu(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setMenu(false));
  if (menuOverlay) {
    menuOverlay.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOverlay?.classList.contains("is-open")) setMenu(false);
  });

  /* ---------- 3. Live Interactive Iframe Toggle + Smooth Loading Overlay ---------- */
  document.querySelectorAll("[data-embed-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const url = btn.dataset.embedToggle;
      const box = targetId ? document.getElementById(targetId) : null;
      if (!box || !url) return;

      const existing = box.querySelector("iframe");
      const allBtns = document.querySelectorAll(`[data-target="${targetId}"]`);

      if (existing) {
        if (box._loaderTimer) clearTimeout(box._loaderTimer);
        existing.remove();
        box.classList.remove("is-live", "is-loading", "is-loaded");
        allBtns.forEach((b) => {
          if (b.classList.contains("browser-btn")) b.textContent = "Launch Live";
        });
      } else {
        box.classList.add("is-live", "is-loading");
        box.classList.remove("is-loaded");
        const iframe = document.createElement("iframe");
        iframe.src = url;
        iframe.title = "Interactive live demo";
        iframe.loading = "eager";
        iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups");

        const finishLoad = () => {
          if (box._loaderTimer) clearTimeout(box._loaderTimer);
          box.classList.remove("is-loading");
          box.classList.add("is-loaded");
        };
        iframe.addEventListener("load", finishLoad, { once: true });
        box._loaderTimer = setTimeout(finishLoad, 8000);

        box.appendChild(iframe);
        allBtns.forEach((b) => {
          if (b.classList.contains("browser-btn")) b.textContent = "Close Live";
        });
      }
    });
  });

  /* Clear preview shimmer as soon as static screenshot loads */
  document.querySelectorAll(".browser-viewport .preview-img").forEach((img) => {
    const vp = img.closest(".browser-viewport");
    const markReady = () => vp?.classList.add("is-img-ready");
    if (img.complete) markReady();
    else img.addEventListener("load", markReady, { once: true });
  });

  /* ---------- 4. FAQ Accordion ---------- */
  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- 5. Project Category Filter (GSAP Flip) ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".projects-grid .project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter || "all";
      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });

      const applyFilter = () => {
        projectCards.forEach((card) => {
          card.style.display = cat === "all" || card.dataset.cat === cat ? "" : "none";
        });
      };

      if (window.gsap && window.Flip && !prefersReduced()) {
        const state = Flip.getState(projectCards);
        applyFilter();
        Flip.from(state, {
          duration: 0.48,
          ease: "power3.out",
          stagger: 0.04,
          onEnter: (els) =>
            gsap.fromTo(els, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.35 }),
          onLeave: (els) =>
            gsap.to(els, { autoAlpha: 0, scale: 0.94, duration: 0.2 }),
          onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh()
        });
      } else {
        applyFilter();
      }
    });
  });

  /* ---------- 6. Live Contact Form (FormSubmit.co AJAX + mailto fallback) ---------- */
  const form = document.getElementById("contactForm");
  if (form) {
    const statusBox = document.getElementById("formStatus");
    const submitBtn = document.getElementById("formSubmitBtn");

    function showStatus(msg, kind) {
      if (!statusBox) return;
      statusBox.textContent = msg;
      statusBox.className = "form-status is-visible " + (kind === "ok" ? "is-success" : "is-error");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (form.elements.name?.value || "").trim();
      const email = (form.elements.email?.value || "").trim();
      const message = (form.elements.message?.value || "").trim();

      if (!name || !email || !message) {
        showStatus("Please fill in your name, email address, and message before sending.", "err");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus("Please enter a valid email address so I can reply.", "err");
        return;
      }

      const origText = submitBtn ? submitBtn.textContent : "Send Message";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      if (statusBox) statusBox.className = "form-status";

      try {
        const endpoint = DATA?.profile?.formEndpoint || "https://formsubmit.co/ajax/ritik45chaurasia@gmail.com";
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            name, email, message,
            _subject: `Portfolio Inquiry from ${name}`,
            _template: "table"
          })
        });
        if (!res.ok) throw new Error("Network error");
        form.reset();
        showStatus("Message sent directly to Ritik. Thanks for reaching out — I will reply soon.", "ok");
      } catch (_err) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        showStatus("Could not reach the form server right now. Opening your email app, or write to ritik45chaurasia@gmail.com.", "err");
        setTimeout(() => {
          window.location.href = `mailto:ritik45chaurasia@gmail.com?subject=${subject}&body=${body}`;
        }, 500);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText;
        }
      }
    });
  }

  /* ---------- 7. Dynamic Case Study Hydration (project.html?id=...) ---------- */
  const caseRoot = document.getElementById("caseStudyRoot");
  if (caseRoot && DATA && Array.isArray(DATA.projects)) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "cnn-classifier";
    const idx = DATA.projects.findIndex((p) => p.id === id);
    const project = idx >= 0 ? DATA.projects[idx] : DATA.projects[0];
    const nextProject = DATA.projects[(Math.max(idx, 0) + 1) % DATA.projects.length];

    document.title = `${project.name} — Ritik Kumar Case Study`;
    const setText = (sel, txt) => {
      const n = document.querySelector(sel);
      if (n) n.textContent = txt;
    };

    setText("#caseCat", project.category);
    setText("#caseTitle", project.name);
    setText("#caseSubtitle", project.subtitle);
    setText("#caseRole", project.role);
    setText("#caseYear", project.year);
    setText("#caseStatus", project.status);
    setText("#casePrimaryCat", project.category);

    const cover = document.querySelector("#caseCover");
    if (cover) {
      cover.className = `case-hero-media ${project.coverClass}`;
      cover.innerHTML = `
        <span class="project-card__badge">${escapeHtml(project.badgeText)}</span>
        <div>
          <h2 class="display-lg" style="color:inherit;margin-bottom:10px;">${escapeHtml(project.name)}</h2>
          <p style="margin:0;max-width:52ch;opacity:0.92;font-size:1.02rem;">${escapeHtml(project.shortDesc)}</p>
        </div>
      `;
    }

    const overviewBox = document.querySelector("#caseOverview");
    if (overviewBox) overviewBox.innerHTML = project.overview.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    setText("#caseChallenge", project.challenge);

    const solBox = document.querySelector("#caseSolution");
    if (solBox) solBox.innerHTML = project.solution.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

    const stackBox = document.querySelector("#caseStack");
    if (stackBox) stackBox.innerHTML = project.stack.map((t) => `<span>${escapeHtml(t)}</span>`).join("");

    const linksBox = document.querySelector("#caseLinks");
    if (linksBox) {
      linksBox.innerHTML = project.links
        .map(
          (l) =>
            `<a class="${l.primary ? "btn-dark" : "btn-ghost"}" href="${escapeAttr(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
        )
        .join("");
    }

    const metricsBox = document.querySelector("#caseMetrics");
    if (metricsBox) {
      metricsBox.innerHTML = project.metrics
        .map(
          (m) => `
          <div class="stat-card" style="padding:18px 20px;">
            <span style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.08em;text-transform:uppercase;color:var(--ink-muted);">${escapeHtml(m.label)}</span>
            <div style="font-family:var(--font-display);font-size:1.45rem;font-weight:800;margin-top:4px;">${escapeHtml(m.value)}</div>
          </div>`
        )
        .join("");
    }

    const nextLink = document.querySelector("#nextProjectLink");
    if (nextLink && nextProject) {
      nextLink.href = `project.html?id=${encodeURIComponent(nextProject.id)}`;
      setText("#nextProjectName", nextProject.name);
      setText("#nextProjectCat", nextProject.category);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function escapeAttr(str) { return escapeHtml(str).replace(/'/g, "&#39;"); }

  /* ---------- 8. Split Words Helper for Scrubbed Headlines ---------- */
  function splitWordsForScrub(el) {
    if (!el || el.dataset.wordsReady) return [];
    el.dataset.wordsReady = "1";
    const spans = [];
    Array.from(el.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((w) => {
          if (!w.trim()) frag.appendChild(document.createTextNode(w));
          else {
            const s = document.createElement("span");
            s.className = "word-span";
            s.textContent = w;
            frag.appendChild(s);
            spans.push(s);
          }
        });
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const text = node.textContent;
        node.textContent = "";
        text.split(/(\s+)/).forEach((w) => {
          if (!w.trim()) node.appendChild(document.createTextNode(w));
          else {
            const s = document.createElement("span");
            s.className = "word-span";
            s.textContent = w;
            node.appendChild(s);
            spans.push(s);
          }
        });
      }
    });
    return spans;
  }

  /* ---------- 9. GSAP 3.15.1 Motion System (Desktop + Mobile!) ---------- */
  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (window.Flip) gsap.registerPlugin(Flip);

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 900px)",
        isMobile: "(max-width: 899px)",
        reduceMotion: "(prefers-reduced-motion: reduce)"
      },
      (ctx) => {
        const { isDesktop, reduceMotion } = ctx.conditions;
        if (reduceMotion) return;

        /* Hero entrance choreography (runs smoothly on BOTH desktop & phone) */
        if (document.querySelector(".hero")) {
          const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
          heroTl
            .from(".hero-in", { y: isDesktop ? 28 : 22, autoAlpha: 0, duration: 0.72, stagger: 0.08 }, 0)
            .from(".hero-main-img", { y: isDesktop ? 36 : 26, scale: 1.05, autoAlpha: 0, duration: 0.9 }, 0.1)
            .from(".hero-orbit-card", { y: 24, autoAlpha: 0, scale: 0.96, duration: 0.72, stagger: 0.1 }, 0.25)
            .from(".hero-corner-left, .hero-stamp", { autoAlpha: 0, scale: 0.9, duration: 0.6 }, 0.35);

          /* Subtle SVG arc draw */
          document.querySelectorAll(".draw-arc").forEach((arc) => {
            const len = arc.getTotalLength();
            gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(arc, { strokeDashoffset: 0, duration: 1.1, ease: "power2.out", delay: 0.32 });
          });

          /* Continuous ambient spin on circular stamp (desktop & mobile) */
          const stampRing = document.querySelector(".hero-stamp .ring-text");
          if (stampRing) {
            gsap.to(stampRing, { rotation: 360, duration: 22, repeat: -1, ease: "none" });
          }

          /* Scroll parallax on portrait (desktop & phone!) */
          gsap.to(".hero-portrait-frame", {
            y: isDesktop ? 30 : 22,
            scale: isDesktop ? 1.02 : 1.04,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.5 }
          });

          /* Gentle floating breath on orbit cards (desktop) */
          if (isDesktop) {
            gsap.to(".float-slow", { y: -11, duration: 3.5, yoyo: true, repeat: -1, ease: "sine.inOut" });
            gsap.to(".float-slow-alt", { y: 11, duration: 4.0, yoyo: true, repeat: -1, ease: "sine.inOut" });

            document.querySelectorAll("[data-parallax]").forEach((card) => {
              const dist = Number(card.dataset.parallax) || 20;
              gsap.to(card, {
                y: dist,
                ease: "none",
                scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.55 }
              });
            });
          }
        }

        /* Scrubbed word-by-word reveals (desktop & phone) */
        document.querySelectorAll(".scrub-headline").forEach((h) => {
          const words = splitWordsForScrub(h);
          if (!words.length) return;
          gsap.fromTo(
            words,
            { opacity: 0.2, y: isDesktop ? 12 : 8 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              stagger: 0.08,
              scrollTrigger: { trigger: h, start: isDesktop ? "top 86%" : "top 92%", end: isDesktop ? "top 40%" : "top 52%", scrub: 0.4 }
            }
          );
        });

        /* Rotating geometric asterisk scrubbed to scroll */
        const star = document.querySelector(".impact-star");
        if (star) {
          gsap.to(star, {
            rotation: 180,
            ease: "none",
            scrollTrigger: { trigger: "#impact", start: "top bottom", end: "bottom top", scrub: 0.55 }
          });
        }

        /* Animated count-up metrics (snappy on desktop & phone) */
        document.querySelectorAll("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          const obj = { val: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: "top 92%",
            once: true,
            onEnter: () => {
              gsap.to(obj, {
                val: target,
                duration: 0.72,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = Math.round(obj.val) + suffix;
                }
              });
            }
          });
        });

        /* Stacking sticky service cards depth scale (desktop & phone!) */
        const sCards = gsap.utils.toArray(".service-card");
        sCards.forEach((card, i) => {
          if (i === sCards.length - 1) return;
          gsap.to(card, {
            scale: isDesktop ? 0.965 : 0.975,
            ease: "none",
            scrollTrigger: { trigger: sCards[i + 1], start: "top 85%", end: "top 26%", scrub: 0.35 }
          });
        });

        /* Skill domains crisp stagger lift on both desktop & phone */
        gsap.utils.toArray(".skill-domain, .stat-card, .browser-card, .project-card, .ach-item").forEach((el) => {
          gsap.from(el, {
            y: isDesktop ? 32 : 24,
            scale: isDesktop ? 0.985 : 0.98,
            autoAlpha: 0,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: el,
              start: isDesktop ? "top 88%" : "top 93%",
              once: true
            }
          });
        });

        /* Desktop-only magnetic micro-hover + project VIEW badge */
        if (isDesktop && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          document.querySelectorAll(".magnetic").forEach((el) => {
            const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
            el.addEventListener("pointermove", (e) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.16);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.22);
            });
            el.addEventListener("pointerleave", () => {
              xTo(0);
              yTo(0);
            });
          });

          const viewCursor = document.getElementById("viewCursor");
          if (viewCursor) {
            const mx = gsap.quickTo(viewCursor, "left", { duration: 0.2, ease: "power3.out" });
            const my = gsap.quickTo(viewCursor, "top", { duration: 0.2, ease: "power3.out" });
            document.querySelectorAll(".project-card").forEach((card) => {
              card.addEventListener("pointerenter", () => viewCursor.classList.add("is-active"));
              card.addEventListener("pointerleave", () => viewCursor.classList.remove("is-active"));
              card.addEventListener("pointermove", (e) => {
                mx(e.clientX);
                my(e.clientY);
              });
            });
          }
        }

        /* Smooth Anchor Scrolling */
        document.querySelectorAll('a[href^="#"]').forEach((link) => {
          link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (!href || href === "#") return;
            const target = document.querySelector(href);
            if (target) {
              e.preventDefault();
              target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          });
        });

        if (document.fonts?.ready) {
          document.fonts.ready.then(() => ScrollTrigger.refresh());
        }
      }
    );
  }

  initMotion();
})();
