(() => {
  "use strict";

  const doc = document;
  const body = doc.body;
  const main = doc.querySelector('[data-role="main"]');
  const preloader = doc.querySelector('[data-role="preloader"]');
  const loadingTag = doc.querySelector('[data-role="loading-tag"]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const style = doc.createElement("style");
  style.textContent = `
    html { scroll-behavior: auto; scrollbar-width: none; }
    html::-webkit-scrollbar { display: none; }
    html:not(.replica-ready) body { overflow: hidden !important; }
    html.replica-ready body { overflow-x: hidden !important; overflow-y: auto !important; }
    .w-webflow-badge { display: none !important; }
    [data-role="main"] { opacity: 0; }
    [data-role="preloader"] { opacity: 1; visibility: visible; }
    .preloader-line, .preloader-wrapper, .center-sub-square, .preloader-square-logo { opacity: 0; }
    .replica-ready [data-role="main"] { opacity: 1; transition: opacity .42s ease; }
    .replica-ready [data-role="preloader"] { opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .35s ease, visibility 0s .35s; }
    [data-widget="content-reveal"] { opacity: 0; clip-path: inset(100% 0 0 100%); transition: clip-path 1.25s cubic-bezier(.65,0,.35,1), opacity .55s ease; }
    [data-widget="content-reveal"][data-reveal*="left"] { clip-path: inset(100% 100% 0 0); }
    [data-widget="content-reveal"].replica-visible { opacity: 1; clip-path: inset(0 0 0 0); }
    [data-widget="text-reveal"], [data-widget="text-split"], [data-widget-test="text-split"] { opacity: 0; transform: translateY(1.2em); transition: opacity .75s ease, transform .9s cubic-bezier(.22,1,.36,1); }
    [data-widget="text-reveal"].replica-visible, [data-widget="text-split"].replica-visible, [data-widget-test="text-split"].replica-visible { opacity: 1; transform: none; }
    [data-widget="card-animation"] { opacity: 0; transform: translateY(32px); transition: opacity .7s ease, transform .9s cubic-bezier(.22,1,.36,1); }
    [data-widget="card-animation"].replica-visible { opacity: 1; transform: none; }
    [data-widget="image-parallax"] [data-role="image"], [data-widget="image-parallax"] img, [data-widget="image-parallax"] video { will-change: transform; }
    [data-role="hover-trigger"] [data-role="hover"] { transition: opacity .4s ease; }
    [data-role="hover-trigger"]:hover [data-role="hover"] { opacity: 1 !important; }
    [data-role="hover-trigger"] [data-role="image"], [data-role="hover-trigger"] [data-role="button"] { transition: border-radius .45s ease, transform .45s ease; }
    [data-role="hover-trigger"]:hover [data-role="image"], [data-role="hover-trigger"]:hover [data-role="button"] { border-radius: 1.25rem; }
    [data-role="navmenu"] { height: 0; opacity: 0; overflow: hidden; transition: height .55s cubic-bezier(.22,1,.36,1), opacity .3s ease; }
    [data-widget="header"].js--open [data-role="navmenu"], [data-widget="header"].replica-menu-open [data-role="navmenu"] { opacity: 1; }
    [data-widget="header"]::before { position: absolute; inset: 0; z-index: -1; content: ""; backdrop-filter: blur(20px); border-radius: inherit; }
    [data-widget="header"].js--open [data-role="hover"], [data-widget="header"].replica-menu-open [data-role="hover"] { opacity: 1 !important; }
    [data-widget="header"].js--open .hover-overlay, [data-widget="header"].replica-menu-open .hover-overlay { backdrop-filter: blur(100px); }
    [data-widget="header"].js--open .header__button-line--top, [data-widget="header"].replica-menu-open .header__button-line--top { transform: translateY(2px) rotate(45deg); }
    [data-widget="header"].js--open .header__button-line--bottom, [data-widget="header"].replica-menu-open .header__button-line--bottom { transform: translateY(-2px) rotate(-45deg); }
    .header__button-line { transition: transform .35s ease; transform-origin: center; }
    [data-marquee-role="parent"], [data-role="marquee-parent"] { overflow: hidden; }
    [data-marquee-role="moving-line"], [data-role="marquee-moving-line"] { display: flex; width: max-content; animation: replica-marquee var(--replica-marquee, 9s) linear infinite; }
    [data-marquee-role="list"], [data-role="marquee-list"] { display: flex; flex: none; }
    @keyframes replica-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
  `;
  doc.head.appendChild(style);

  const animate = (element, frames, options) => {
    if (!element) return Promise.resolve();
    if (reduceMotion) {
      Object.assign(element.style, frames[frames.length - 1]);
      return Promise.resolve();
    }
    return element.animate(frames, options).finished.catch(() => undefined);
  };

  const initPreloader = async () => {
    if (!preloader || !main) {
      doc.documentElement.classList.add("replica-ready");
      return;
    }

    body.style.overflow = "hidden";
    const wrapper = doc.querySelector(".preloader-wrapper");
    const h1 = doc.querySelector(".horizontal-1");
    const v1 = doc.querySelector(".vertical-1");
    const v2 = doc.querySelector(".vertical-2");
    const h2 = doc.querySelector(".horizontal-2");
    const logo = doc.querySelector(".preloader-square-logo");
    const squares = [...doc.querySelectorAll(".center-sub-square")];

    await animate(wrapper, [{ opacity: 0 }, { opacity: 1 }], { duration: 280, fill: "forwards", easing: "ease-in-out" });
    await animate(h1, [{ opacity: 0, transform: "scaleX(0)", transformOrigin: "left" }, { opacity: 1, transform: "scaleX(1)", transformOrigin: "left" }], { duration: 480, fill: "forwards", easing: "ease-in-out" });
    await Promise.all([
      animate(v1, [{ opacity: 0, transform: "scaleY(0)", transformOrigin: "bottom" }, { opacity: 1, transform: "scaleY(1)", transformOrigin: "bottom" }], { duration: 520, fill: "forwards", easing: "ease-in-out" }),
      animate(squares[0], [{ opacity: 0, transform: "scale(0) rotate(45deg)" }, { opacity: 1, transform: "scale(1) rotate(0)" }], { duration: 440, delay: 230, fill: "forwards", easing: "cubic-bezier(.34,1.56,.64,1)" }),
      animate(logo, [{ opacity: 0 }, { opacity: 1 }], { duration: 1250, fill: "forwards", easing: "ease-in-out" })
    ]);
    await Promise.all([
      animate(v2, [{ opacity: 0, transform: "scaleY(0)", transformOrigin: "top" }, { opacity: 1, transform: "scaleY(1)", transformOrigin: "top" }], { duration: 480, fill: "forwards", easing: "ease-in-out" }),
      animate(squares[1], [{ opacity: 0, transform: "scale(0) rotate(45deg)" }, { opacity: 1, transform: "scale(1) rotate(0)" }], { duration: 400, delay: 160, fill: "forwards", easing: "cubic-bezier(.34,1.56,.64,1)" })
    ]);
    await Promise.all([
      animate(h2, [{ opacity: 0, transform: "scaleX(0)", transformOrigin: "right" }, { opacity: 1, transform: "scaleX(1)", transformOrigin: "right" }], { duration: 480, fill: "forwards", easing: "ease-in-out" }),
      ...squares.slice(2).map((square, index) => animate(square, [{ opacity: 0, transform: "scale(0) rotate(45deg)" }, { opacity: 1, transform: "scale(1) rotate(0)" }], { duration: 380, delay: 170 + index * 90, fill: "forwards", easing: "cubic-bezier(.34,1.56,.64,1)" }))
    ]);
    await new Promise(resolve => setTimeout(resolve, 180));
    doc.documentElement.classList.add("replica-ready");
    body.style.overflow = "";
  };

  const initLoadingCursor = () => {
    if (!loadingTag) return;
    let tx = innerWidth / 2;
    let ty = innerHeight / 2;
    let x = tx;
    let y = ty;
    const onMove = event => { tx = event.clientX; ty = event.clientY; };
    addEventListener("pointermove", onMove, { passive: true });
    const tick = () => {
      x += (tx - x) * .12;
      y += (ty - y) * .12;
      loadingTag.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (!doc.documentElement.classList.contains("replica-ready")) requestAnimationFrame(tick);
    };
    tick();
  };

  const initReveals = () => {
    const heroMarqueeText = doc.querySelector('[data-widget-id="hero-longbow"] [data-widget="text-split"]');
    const targets = [...doc.querySelectorAll('[data-widget="content-reveal"], [data-widget="text-reveal"], [data-widget="text-split"], [data-widget-test="text-split"], [data-widget="card-animation"]')]
      .filter(el => el !== heroMarqueeText);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("replica-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .14, rootMargin: "0px 0px -8%" });
    targets.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
      observer.observe(el);
    });

    let queued = false;
    const revealVisible = () => {
      queued = false;
      targets.forEach(el => {
        if (el.classList.contains("replica-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < innerHeight * .92 && rect.bottom > innerHeight * .02) {
          el.classList.add("replica-visible");
          observer.unobserve(el);
        }
      });
    };
    const queueReveal = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(revealVisible);
      }
    };
    addEventListener("scroll", queueReveal, { passive: true });
    addEventListener("resize", queueReveal, { passive: true });
    queueReveal();

    if (heroMarqueeText) {
      const revealHeroMarquee = () => heroMarqueeText.classList.toggle("replica-visible", scrollY > 100);
      addEventListener("scroll", revealHeroMarquee, { passive: true });
      revealHeroMarquee();
    }
  };

  const initMarquees = () => {
    doc.querySelectorAll('[data-widget="marquee"]').forEach(widget => {
      const moving = widget.querySelector('[data-role="marquee-moving-line"], [data-marquee-role="moving-line"]');
      const list = widget.querySelector('[data-role="marquee-list"], [data-marquee-role="list"]');
      if (!moving || !list) return;
      if (moving.children.length < 2) moving.appendChild(list.cloneNode(true));
      const duration = Number(widget.getAttribute("data-widget-duration")) || 6;
      moving.style.setProperty("--replica-marquee", `${Math.max(5, duration * 2.2)}s`);
    });
  };

  const initHeader = () => {
    const header = doc.querySelector('[data-widget="header"]');
    const menu = header?.querySelector('[data-role="navmenu"]');
    if (!header || !menu) return;
    header.querySelectorAll('[data-role="header-button"]').forEach(button => {
      button.addEventListener("click", event => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const open = header.dataset.replicaOpen !== "true";
        header.dataset.replicaOpen = String(open);
        header.classList.toggle("js--open", open);
        header.classList.toggle("replica-menu-open", open);
        menu.setAttribute("aria-hidden", String(!open));
        menu.style.height = open ? `${menu.scrollHeight}px` : "0px";
        if (open) {
          menu.querySelectorAll('[data-widget="text-reveal"], [data-widget="text-split"], [data-widget-test="text-split"], [data-widget="card-animation"]').forEach(el => el.classList.add("replica-visible"));
        }
      }, true);
    });
  };

  const initParallax = () => {
    if (reduceMotion) return;
    const items = [...doc.querySelectorAll('[data-widget="image-parallax"]')].map(wrapper => ({
      wrapper,
      media: wrapper.querySelector('[data-role="image"], img, video')
    })).filter(item => item.media);
    let queued = false;
    const update = () => {
      queued = false;
      items.forEach(({ wrapper, media }) => {
        const rect = wrapper.getBoundingClientRect();
        if (rect.bottom < -150 || rect.top > innerHeight + 150) return;
        const center = rect.top + rect.height / 2;
        const progress = (center - innerHeight / 2) / innerHeight;
        media.style.transform = `translate3d(0, ${(-progress * 6).toFixed(2)}%, 0) scale(1.08)`;
      });
    };
    addEventListener("scroll", () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  };

  const initStickyGallery = () => {
    const widget = doc.querySelector('[data-widget="gallery-sticky"]');
    const section = widget?.querySelector('.section--sticky');
    const wrapper = widget?.querySelector('[data-role="content-sticky"]');
    const content = widget?.querySelector('[data-role="content"]');
    if (!widget || !section || !wrapper || !content || innerWidth < 768 || reduceMotion) return;

    section.style.position = "relative";
    content.style.width = "100%";
    content.style.height = "100%";
    let queued = false;

    const update = () => {
      queued = false;
      const top = section.getBoundingClientRect().top + scrollY;
      const start = top - innerHeight;
      const end = top + section.offsetHeight - innerHeight * .59;
      const progress = Math.max(0, Math.min(1, (scrollY - start) / Math.max(1, end - start)));
      const startWidth = innerWidth / 3;
      const startHeight = innerHeight / 2;
      const width = startWidth + (innerWidth - 20 - startWidth) * progress;
      const height = startHeight + (innerHeight - 20 - startHeight) * progress;

      Object.assign(wrapper.style, {
        width: `${width}px`,
        height: `${height}px`,
        left: "50%",
        margin: "0",
        zIndex: "2"
      });

      if (scrollY < start) {
        Object.assign(wrapper.style, {
          position: "absolute",
          top: "0px",
          transform: "translateX(-50%)"
        });
      } else if (scrollY <= end) {
        const topPercent = 50 + Math.pow(1 - progress, 3) * 50;
        Object.assign(wrapper.style, {
          position: "fixed",
          top: `${topPercent}%`,
          transform: "translate(-50%, -50%)"
        });
      } else {
        Object.assign(wrapper.style, {
          position: "absolute",
          top: `${end - top + innerHeight / 2}px`,
          transform: "translate(-50%, -50%)"
        });
      }
    };

    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue, { passive: true });
    update();
  };

  const protectReplicaNavigation = () => {
    doc.addEventListener("click", event => {
      const link = event.target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href === "/" || href === "/#gallery" || href === "/#team") {
        event.preventDefault();
        const id = href.split("#")[1];
        if (id) doc.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        else scrollTo({ top: 0, behavior: "smooth" });
      }
      if (href.startsWith("/speedster") || href.startsWith("/roadster")) event.preventDefault();
    });
  };

  const startReplica = () => {
    initLoadingCursor();
    initMarquees();
    initHeader();
    initReveals();
    initParallax();
    initStickyGallery();
    protectReplicaNavigation();
    initPreloader();
  };

  if (doc.body && main && preloader) startReplica();
  else doc.addEventListener("DOMContentLoaded", startReplica, { once: true });
})();
