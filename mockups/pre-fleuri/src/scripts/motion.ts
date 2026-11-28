import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const motionOk = root.hasAttribute("data-motion");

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
  const hero = document.getElementById("accueil");
  if (!bar || !hero || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    ([entry]) => {
      bar.dataset.visible = String(!entry.isIntersecting);
    },
    { threshold: 0.2 },
  );
  io.observe(hero);
}

function countUp() {
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals ?? 0);
    const fmt = (v: number) =>
      v.toLocaleString("fr-CH", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    el.textContent = fmt(target);
    if (!motionOk) return;
    const state = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.fromTo(
          state,
          { v: 0 },
          {
            v: target,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = fmt(state.v);
            },
            onComplete: () => {
              el.textContent = fmt(target);
            },
          },
        ),
    });
  });
}

function heroIntro() {
  if (!motionOk) return;
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.from("[data-hero-line]", { yPercent: 110, opacity: 0, duration: 1, stagger: 0.12 })
    .from("[data-hero-fade]", { y: 18, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.5");
  gsap.to("[data-hero-image]", {
    yPercent: 8,
    scale: 1.06,
    ease: "none",
    scrollTrigger: { trigger: "#accueil", start: "top top", end: "bottom top", scrub: true },
  });
}

function reveals() {
  if (!motionOk) return;
  gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
  gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.2,
        ease: "power3.out",
        transformOrigin: "left center",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      },
    );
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

  gsap.set(steps, { autoAlpha: 0 });
  gsap.set(steps[0], { autoAlpha: 1 });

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
    const at = i;
    if (i > 0) {
      tl.to(steps[i - 1], { autoAlpha: 0, duration: 0.35 }, at - 0.2);
      tl.fromTo(step, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, at - 0.2);
      if (img) tl.fromTo(img, { scale: 1.12, yPercent: 6 }, { scale: 1, yPercent: 0, duration: 0.9 }, at - 0.2);
      if (copy) tl.fromTo(copy, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, at - 0.05);
    }
    tl.add(() => {
      dots.forEach((d, j) => d.toggleAttribute("data-active", j === i));
    }, at);
  });
  tl.add(() => dots.forEach((d, j) => d.toggleAttribute("data-active", j === 0)), 0);
  tl.to({}, { duration: 0.6 });
  if (bar) tl.fromTo(bar, { scaleY: 0 }, { scaleY: 1, duration: tl.duration(), ease: "none" }, 0);
}

function boot() {
  highlightToday();
  setupStickyCall();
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
  if (motionOk) ScrollTrigger.refresh();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
