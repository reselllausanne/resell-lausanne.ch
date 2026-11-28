import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const motionOk = root.hasAttribute("data-motion");

function onceInView(el: Element, cb: () => void, rootMargin = "0px 0px -10% 0px") {
  if (!("IntersectionObserver" in window)) {
    cb();
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        cb();
      }
    },
    { rootMargin },
  );
  io.observe(el);
}

function highlightToday() {
  const short = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "Europe/Zurich",
  }).format(new Date());
  const map: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const dow = map[short];
  document.querySelectorAll<HTMLElement>("[data-dow]").forEach((row) => {
    const isToday = Number(row.dataset.dow) === dow;
    row.toggleAttribute("data-today", isToday);
    const tag = row.querySelector<HTMLElement>("[data-today-tag]");
    if (tag) tag.hidden = !isToday;
  });
}

function setupStickyCall() {
  const bar = document.getElementById("call-bar");
  if (!bar || !("IntersectionObserver" in window)) return;
  const watched = ["accueil", "voyage", "infos"]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => !!el);
  const inView = new Set<Element>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
      bar.dataset.visible = String(inView.size === 0);
    },
    { threshold: [0, 0.05] },
  );
  watched.forEach((el) => io.observe(el));
}

function setupHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  const update = () => header.setAttribute("data-scrolled", String(window.scrollY > 60));
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function setupCopyPhone() {
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  document.querySelectorAll<HTMLButtonElement>("[data-copy-phone]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copyPhone ?? "";
      try {
        await navigator.clipboard.writeText(value);
        if (status) status.textContent = `Numéro copié : ${value}`;
        btn.dataset.copied = "true";
        setTimeout(() => {
          btn.dataset.copied = "false";
          if (status) status.textContent = "";
        }, 2500);
      } catch {
        if (status) status.textContent = `Copie impossible. Numéro : ${value}`;
      }
    });
  });
}

function countUp() {
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals ?? 0);
    const grouping = el.dataset.grouping !== "false";
    const fmt = (v: number) =>
      v.toLocaleString("fr-CH", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: grouping,
      });
    el.textContent = fmt(target);
    if (!motionOk || !grouping) return;
    onceInView(el, () => {
      const state = { v: 0 };
      gsap.to(state, {
        v: target,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = fmt(state.v);
        },
        onComplete: () => {
          el.textContent = fmt(target);
        },
      });
    }, "0px 0px -5% 0px");
  });
}

function heroIntro() {
  if (!motionOk) return;
  gsap.set("[data-hero-line]", { yPercent: 110, opacity: 0 });
  gsap.set("[data-hero-fade]", { y: 18, opacity: 0 });
  root.setAttribute("data-js-ready", "");
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.to("[data-hero-line]", { yPercent: 0, opacity: 1, duration: 1, stagger: 0.12 }).to(
    "[data-hero-fade]",
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
    "-=0.5",
  );
  gsap.to("[data-hero-image]", {
    yPercent: 8,
    scale: 1.06,
    ease: "none",
    scrollTrigger: { trigger: "#accueil", start: "top top", end: "bottom top", scrub: true },
  });
}

function reveals() {
  if (!motionOk) return;
  document.querySelectorAll<HTMLElement>(".reveal, [data-bar]").forEach((el) => {
    onceInView(el, () => el.classList.add("is-in"), "0px 0px -8% 0px");
  });
}

function voyage() {
  if (!motionOk) return;
  const stage = document.querySelector<HTMLElement>("[data-voyage]");
  if (!stage) return;
  const steps = gsap.utils.toArray<HTMLElement>("[data-voyage-step]", stage);
  const dots = gsap.utils.toArray<HTMLElement>("[data-voyage-dot]", stage);
  const bar = stage.querySelector<HTMLElement>("[data-voyage-fill]");
  if (steps.length < 2) return;

  // opacity (et non visibility) : les 4 étapes restent dans l'arbre d'accessibilité.
  gsap.set(steps, { opacity: 0, pointerEvents: "none" });
  gsap.set(steps[0], { opacity: 1, pointerEvents: "auto" });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${steps.length * 85}%`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  steps.forEach((step, i) => {
    const img = step.querySelector("[data-step-img]");
    const copy = step.querySelector("[data-step-copy]");
    if (i > 0) {
      tl.to(steps[i - 1], { opacity: 0, pointerEvents: "none", duration: 0.35 }, i - 0.2);
      tl.fromTo(step, { opacity: 0 }, { opacity: 1, pointerEvents: "auto", duration: 0.35 }, i - 0.2);
      if (img) tl.fromTo(img, { scale: 1.12, yPercent: 6 }, { scale: 1, yPercent: 0, duration: 0.9 }, i - 0.2);
      if (copy) tl.fromTo(copy, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, i - 0.05);
    }
    tl.add(() => {
      dots.forEach((d, j) => d.toggleAttribute("data-active", j === i));
    }, i);
  });
  tl.add(() => dots.forEach((d, j) => d.toggleAttribute("data-active", j === 0)), 0);
  tl.to({}, { duration: 0.6 });
  if (bar) tl.fromTo(bar, { scaleY: 0 }, { scaleY: 1, duration: tl.duration(), ease: "none" }, 0);
}

function refreshOnHeightChange() {
  if (!motionOk || !("ResizeObserver" in window)) return;
  let lastH = root.scrollHeight;
  let timer: number | undefined;
  new ResizeObserver(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      const h = root.scrollHeight;
      if (h !== lastH) {
        lastH = h;
        ScrollTrigger.refresh();
      }
    }, 120);
  }).observe(document.body);
}

function boot() {
  highlightToday();
  setupStickyCall();
  setupHeader();
  setupCopyPhone();
  countUp();

  if (motionOk) {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector<HTMLElement>(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -8 });
        history.replaceState(null, "", id);
      });
    });
  }

  heroIntro();
  voyage();
  reveals();
  refreshOnHeightChange();
  if (motionOk) ScrollTrigger.refresh();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
