import { startForm } from "./form";

declare global { interface Window { motionReady?: boolean } }

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
const MOTION = document.documentElement.classList.contains("motion");
const icon = (id: string) => `<svg class="i"><use href="#${id}"/></svg>`;

/* Menu */
{
  const burger = $("#burger"), nav = $("#nav");
  burger.onclick = () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    burger.innerHTML = icon(open ? "cl" : "mn");
  };
  nav.onclick = (e) => { if ((e.target as Element).closest("a") && nav.classList.contains("open")) burger.click(); };
}

/* Alumni: one card every two seconds. It waits while someone hovers, holds, drags or tabs into it. */
{
  const track = $("#track");
  const cards = [...track.children] as HTMLElement[], count = cards.length;
  let timer = 0, settle = 0, held = false, touching = false, seen = false, grab: { x: number; left: number } | null = null;

  /* The cards repeat once, so the last card moves on to the first. */
  if (MOTION) cards.forEach((card) => {
    const copy = card.cloneNode(true) as HTMLElement;
    copy.inert = true;
    track.append(copy);
  });
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const at = () => Math.round(track.scrollLeft / step());
  const go = (to: number) => track.scrollTo({ left: to * step(), behavior: MOTION ? "smooth" : "instant" });

  const plan = () => {
    clearTimeout(timer);
    if (MOTION && seen && !held && !document.hidden) timer = window.setTimeout(() => { go(at() + 1); plan(); }, 2000);
  };
  const hold = (on: boolean) => { held = on; plan(); };

  /* Once a swipe or step settles on a repeated card, swap it for the real one. */
  const soon = () => {
    clearTimeout(settle);
    settle = window.setTimeout(() => {
      if (touching || grab) return;
      track.classList.remove("drag");
      if (at() >= count) track.scrollTo({ left: track.scrollLeft - count * step(), behavior: "instant" });
    }, 140);
  };
  track.addEventListener("scroll", soon, { passive: true });

  track.addEventListener("touchstart", () => { touching = true; hold(true); }, { passive: true });
  for (const type of ["touchend", "touchcancel"]) track.addEventListener(type, () => { touching = false; hold(false); soon(); }, { passive: true });
  track.addEventListener("contextmenu", (e) => { if (touching) e.preventDefault(); });

  track.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hold(true); });
  track.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !grab) hold(false); });
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button) return;
    grab = { x: e.clientX, left: track.scrollLeft };
    track.setPointerCapture(e.pointerId);
    track.classList.add("drag");
  });
  track.addEventListener("pointermove", (e) => { if (grab) track.scrollLeft = grab.left + grab.x - e.clientX; });
  for (const type of ["pointerup", "pointercancel"] as const) track.addEventListener(type, () => {
    if (!grab) return;
    grab = null;
    go(at());
    soon();
    hold(track.matches(":hover"));
  });
  track.addEventListener("focusin", () => { if (track.matches(":focus-visible")) hold(true); });
  track.addEventListener("focusout", () => hold(false));

  document.addEventListener("visibilitychange", plan);
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; plan(); }, { threshold: 0.4 }).observe(track);
}

/* Moving rows of companies and reviews stop while a finger holds them */
$$(".belt").forEach((belt) => {
  belt.addEventListener("touchstart", () => belt.classList.add("held"), { passive: true });
  for (const type of ["touchend", "touchcancel"]) belt.addEventListener(type, () => belt.classList.remove("held"), { passive: true });
});

/* Program fit: everything starts closed, and one background opens at a time */
{
  const buttons = $$("#fit .fit-b");
  buttons.forEach((button) => (button.onclick = () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    buttons.forEach((b) => {
      const on = b === button && open;
      b.setAttribute("aria-expanded", String(on));
      document.getElementById(b.getAttribute("aria-controls")!)!.classList.toggle("open", on);
    });
  }));
}

/* Stacking cards: the front card lights up and its screen fills in; covered cards shrink and dim */
if (MOTION) {
  const cards = $$(".card");
  let busy = false;
  const run = () => {
    busy = false;
    const tops = cards.map((c) => c.getBoundingClientRect().top), h = cards[0].offsetHeight;
    const covered = cards.map((_, i) => i + 1 < cards.length ? Math.max(0, Math.min(1, (h + 24 - (tops[i + 1] - tops[i])) / h)) : 0);
    const front = Math.max(0, covered.findIndex((v) => v < 0.55));
    cards.forEach((c, i) => {
      c.style.transform = covered[i] ? `scale(${1 - covered[i] * 0.05})` : "";
      c.style.filter = covered[i] ? `brightness(${1 - covered[i] * 0.35})` : "";
      c.classList.toggle("lit", i === front);
      if (tops[i] < innerHeight - h * 0.6) c.classList.add("reached");
    });
  };
  addEventListener("scroll", () => { if (!busy) { busy = true; requestAnimationFrame(run); } }, { passive: true });
  run();
}

/* Questions */
$("#qs").onclick = (e) => {
  const b = (e.target as Element).closest("button");
  if (b) b.setAttribute("aria-expanded", String(b.nextElementSibling!.classList.toggle("open")));
};

/* Footer menu on phones */
{
  const dialog = $<HTMLDialogElement>("#foot-dialog");
  $("#foot-open").onclick = () => dialog.showModal();
  dialog.onclick = (e) => { if ((e.target as Element).closest("#foot-close, a")) dialog.close(); };
}

startForm();

/* Scroll-triggered motion: headline light, portrait entrance, number count-ups */
if (MOTION) {
  const count = (el: HTMLElement) => {
    const end = el.textContent, to = Number(el.dataset.to), places = Number(el.dataset.f || 0), prefix = el.dataset.p || "", suffix = el.dataset.s || "", t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1700)), v = to * (1 - (1 - p) ** 4);
      el.textContent = p < 1 ? prefix + (places ? v.toFixed(places) : Math.round(v).toLocaleString("en-IN")) + suffix : end;
      if (p < 1) requestAnimationFrame(step);
    };
    step(t0);
  };
  const io = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    const el = target as HTMLElement;
    io.unobserve(el);
    if (el.dataset.to) return count(el);
    el.classList.add("in");
    if (el.tagName === "H1") el.closest(".hero")!.classList.add("go");
    if (el.classList.contains("sweep")) setTimeout(() => el.classList.remove("sweep"), 2400);
  }), { threshold: 0.2 });
  $$(".sweep,[data-in],[data-to]").forEach((el) => io.observe(el));
}
window.motionReady = true;
