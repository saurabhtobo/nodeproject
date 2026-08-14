(function () {
  const header = document.querySelector(".header");
  const hamburger = document.querySelector(".hamburger");
  const mobile = document.querySelector(".mobile-panel");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  hamburger?.addEventListener("click", () => {
    const open = mobile.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const dur = 1200;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) run();
    }, { threshold: 0.4 });
    io.observe(el);
  });

  const filters = document.querySelectorAll("[data-filter]");
  const items = document.querySelectorAll("[data-cat]");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const val = btn.dataset.filter;
      items.forEach((item) => {
        const show = val === "all" || item.dataset.cat === val || item.dataset.cat.split(" ").includes(val);
        item.style.display = show ? "" : "none";
      });
    });
  });

  const lb = document.querySelector(".lightbox");
  const lbImg = lb?.querySelector("img");
  document.querySelectorAll("[data-lightbox]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      if (!lb || !lbImg) return;
      lbImg.src = a.getAttribute("href");
      lbImg.alt = a.querySelector("img")?.alt || "";
      lb.classList.add("open");
    });
  });
  lb?.querySelector("button")?.addEventListener("click", () => lb.classList.remove("open"));
  lb?.addEventListener("click", (e) => {
    if (e.target === lb) lb.classList.remove("open");
  });

  const slides = document.querySelectorAll("[data-slide]");
  const dots = document.querySelectorAll("[data-dot]");
  let i = 0;
  const show = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, idx) => { s.style.display = idx === i ? "block" : "none"; });
    dots.forEach((d, idx) => d.classList.toggle("on", idx === i));
  };
  if (slides.length) {
    show(0);
    dots.forEach((d, idx) => d.addEventListener("click", () => show(idx)));
    setInterval(() => show(i + 1), 6500);
  }

  document.querySelectorAll("form[data-enquiry]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.hidden = true;
      const ok = form.parentElement.querySelector(".success");
      if (ok) ok.classList.add("show");
    });
  });
})();
