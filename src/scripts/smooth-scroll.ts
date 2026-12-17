import Lenis from "lenis";

declare global {
  interface Window {
    mmLenis?: Lenis;
  }
}

/** Inicializa Lenis una sola vez (persiste entre navegaciones del ClientRouter). */
export function initSmoothScroll() {
  if (window.mmLenis) return window.mmLenis;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    anchors: false,
  });

  const raf = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  window.mmLenis = lenis;
  return lenis;
}

export function scrollToTop() {
  if (window.mmLenis) window.mmLenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

/** Desplaza suavemente hasta un ancla (#id), con Lenis si está activo. */
export function scrollToSection(hash: string) {
  let id: string;
  try {
    id = decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    return;
  }
  const target = id ? document.getElementById(id) : null;
  if (!target) return;

  if (window.mmLenis) window.mmLenis.scrollTo(target, { duration: 1.4 });
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${encodeURIComponent(id)}`);
}

let anchorsBound = false;

/**
 * Intercepta enlaces ancla dentro de la misma página en fase de captura para evitar
 * que el ClientRouter de Astro haga un fetch/swap y devuelva el scroll a 0.
 */
export function initAnchorLinks() {
  if (anchorsBound) return;
  anchorsBound = true;

  document.addEventListener(
    "click",
    (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }

      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) {
        return;
      }

      const url = new URL(link.href, location.href);
      if (
        url.origin !== location.origin ||
        url.pathname !== location.pathname ||
        !url.hash
      ) {
        return;
      }

      const id = decodeURIComponent(url.hash.slice(1));
      if (!id || !document.getElementById(id)) return;

      event.preventDefault();
      scrollToSection(url.hash);
    },
    { capture: true },
  );
}
