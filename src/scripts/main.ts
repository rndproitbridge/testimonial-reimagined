import { startForm } from "./form";

declare global { interface Window { motionReady?: boolean } }

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
const MOTION = document.documentElement.classList.contains("motion");
const icon = (id: string) => `<svg class="i"><use href="#${id}"/></svg>`;
const wide = matchMedia("(min-width:861px)");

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

/* Alumni: one step every two seconds. It waits while someone hovers, holds or tabs into it. */
{
  const track = $("#track");
  const pans = [...track.children] as HTMLElement[], count = pans.length;
  let current = 0, timer = 0, held = false, seen = false;

  /* On phones the first two cards repeat at the end, so the last card moves on to the first. */
  if (MOTION) pans.slice(0, 2).forEach((p) => {
    const copy = p.cloneNode(true) as HTMLElement;
    copy.classList.add("clone");
    copy.classList.remove("on");
    copy.inert = true;
    track.append(copy);
  });
  const all = [...track.children] as HTMLElement[];
  const left = (i: number) => all[i].offsetLeft - all[0].offsetLeft;

  const plan = () => {
    clearTimeout(timer);
    if (MOTION && seen && !held && !document.hidden) timer = window.setTimeout(() => move(current + 1), 2000);
  };
  const mark = (i: number) => {
    current = i;
    pans.forEach((p, n) => p.classList.toggle("on", n === i));
  };
  const move = (to: number) => {
    if (wide.matches) mark(to % count);
    else track.scrollTo({ left: left(Math.min(to, all.length - 1)), behavior: "smooth" });
    plan();
  };
  const hold = (on: boolean) => { held = on; plan(); };

  track.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hold(true); });
  track.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hold(false); });
  track.addEventListener("touchstart", () => hold(true), { passive: true });
  for (const type of ["touchend", "touchcancel"]) track.addEventListener(type, () => hold(false), { passive: true });
  track.addEventListener("focusin", (e) => { if ((e.target as Element).matches(":focus-visible")) hold(true); });
  track.addEventListener("focusout", () => hold(false));
  track.addEventListener("contextmenu", (e) => { if (!wide.matches) e.preventDefault(); });
  track.onclick = (e) => {
    const hit = (e.target as Element).closest(".hit");
    if (hit) { mark(pans.indexOf(hit.parentElement!)); plan(); }
  };

  /* Once a swipe or step settles, note the card in view and swap a repeated card for the real one. */
  let settle = 0;
  const settled = () => {
    if (wide.matches || held) return;
    const at = Math.round(track.scrollLeft / left(1));
    if (at >= count) track.scrollTo({ left: track.scrollLeft - left(count), behavior: "instant" });
    mark(at % count);
  };
  const soon = () => { clearTimeout(settle); settle = window.setTimeout(settled, 140); };
  for (const type of ["scroll", "touchend", "touchcancel"]) track.addEventListener(type, soon, { passive: true });

  document.addEventListener("visibilitychange", plan);
  wide.addEventListener("change", () => { track.scrollLeft = 0; mark(0); plan(); });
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
    const end = el.textContent, to = Number(el.dataset.to), places = Number(el.dataset.f || 0), suffix = el.dataset.s || "", t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1700)), v = to * (1 - (1 - p) ** 4);
      el.textContent = p < 1 ? (places ? v.toFixed(places) : Math.round(v).toLocaleString("en-IN")) + suffix : end;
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
