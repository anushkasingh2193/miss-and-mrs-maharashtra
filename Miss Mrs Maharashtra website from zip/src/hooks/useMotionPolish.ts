import { useEffect } from "react";

const TAB_LIST_SELECTOR = "[data-motion-tab-list]";
const MAGNETIC_SELECTOR = ".gold-cta, [data-magnetic]";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function syncTabGlide(list: HTMLElement) {
  let glide = list.querySelector<HTMLElement>(".tab-pill-glide");
  if (!glide) {
    glide = document.createElement("span");
    glide.className = "tab-pill-glide";
    glide.setAttribute("aria-hidden", "true");
    list.appendChild(glide);
  }

  const active = list.querySelector<HTMLElement>('[aria-selected="true"], [aria-pressed="true"], .is-active');
  if (!active) {
    glide.style.opacity = "0";
    return;
  }

  const listRect = list.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  glide.style.width = `${activeRect.width}px`;
  glide.style.height = `${activeRect.height}px`;
  glide.style.transform = `translate3d(${activeRect.left - listRect.left}px, ${activeRect.top - listRect.top}px, 0)`;
  glide.style.opacity = "1";
}

export function useMotionPolish() {
  useEffect(() => {
    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = reduceMotionQuery.matches;
    const tabLists = new Set<HTMLElement>();
    let raf = 0;
    let holdFrame = 0;
    let holdTarget: HTMLElement | null = null;
    let holdStarted = 0;

    const syncAllTabs = () => {
      document.querySelectorAll<HTMLElement>(TAB_LIST_SELECTOR).forEach((list) => {
        tabLists.add(list);
        syncTabGlide(list);
      });
    };

    const onMediaChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
    };

    const markImageReady = (event: Event) => {
      const image = event.target;
      if (image instanceof HTMLImageElement && image.matches("[data-skeleton-image]")) {
        image.classList.add("is-loaded");
      }
    };

    const pressToggle = (target: HTMLElement) => {
      target.classList.remove("is-pressing");
      void target.offsetWidth;
      target.classList.add("is-pressing");
      window.setTimeout(() => target.classList.remove("is-pressing"), 460);
    };

    const updateMenuOrigin = () => {
      const menu = document.querySelector<HTMLElement>("[data-mobile-menu]");
      const trigger = document.querySelector<HTMLElement>("[data-mobile-menu-trigger]");
      if (!menu || !trigger) return;
      const triggerRect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      menu.style.setProperty("--menu-origin-x", `${clamp(triggerRect.left + triggerRect.width / 2 - menuRect.left, 16, menuRect.width - 16)}px`);
      menu.style.setProperty("--menu-origin-y", `${clamp(triggerRect.bottom - menuRect.top, 0, menuRect.height)}px`);
    };

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-motion-toggle]");
      if (target && !reduceMotion) pressToggle(target);

      if ((event.target as Element | null)?.closest("[data-mobile-menu-trigger]")) {
        window.requestAnimationFrame(updateMenuOrigin);
      }

      const progressButton = (event.target as Element | null)?.closest<HTMLElement>("[data-progress-button]");
      if (progressButton && !progressButton.hasAttribute("aria-disabled")) {
        progressButton.dataset.progress = "true";
        window.setTimeout(() => {
          progressButton.dataset.progress = "false";
        }, 1100);
      }
    };

    const resetMagnetic = (target: HTMLElement) => {
      target.style.setProperty("--magnetic-x", "0px");
      target.style.setProperty("--magnetic-y", "0px");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion || event.pointerType === "touch") return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(MAGNETIC_SELECTOR);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = clamp((event.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1), -0.5, 0.5);
      const y = clamp((event.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1), -0.5, 0.5);
      target.style.setProperty("--magnetic-x", `${x * 8}px`);
      target.style.setProperty("--magnetic-y", `${y * 6}px`);
      target.classList.add("is-magnetic");
    };

    const onPointerOut = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(MAGNETIC_SELECTOR);
      if (!target) return;
      const related = event.relatedTarget as Node | null;
      if (related && target.contains(related)) return;
      resetMagnetic(target);
      target.classList.remove("is-magnetic");
    };

    const updateHold = (time: number) => {
      if (!holdTarget) return;
      const progress = clamp((time - holdStarted) / 650, 0, 1);
      holdTarget.style.setProperty("--hold-progress", String(progress));
      if (progress < 1) holdFrame = window.requestAnimationFrame(updateHold);
    };

    const endHold = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-hold-confirm]");
      if (!target || target !== holdTarget) return;
      target.dataset.holdComplete = (Number(target.style.getPropertyValue("--hold-progress")) >= 1).toString();
      target.style.setProperty("--hold-progress", "0");
      holdTarget = null;
      if (holdFrame) window.cancelAnimationFrame(holdFrame);
    };

    const startHold = (event: PointerEvent) => {
      if (reduceMotion) return;
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-hold-confirm]");
      if (!target) return;
      holdTarget = target;
      holdStarted = performance.now();
      target.dataset.holdComplete = "false";
      holdFrame = window.requestAnimationFrame(updateHold);
    };

    const onResize = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(syncAllTabs);
    };

    const observer = new MutationObserver(() => syncAllTabs());
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-selected", "aria-pressed"] });
    document.addEventListener("load", markImageReady, true);
    document.addEventListener("click", onClick);
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    document.addEventListener("pointerdown", startHold, { passive: true });
    document.addEventListener("pointerup", endHold, { passive: true });
    document.addEventListener("pointercancel", endHold, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    reduceMotionQuery.addEventListener("change", onMediaChange);

    document.querySelectorAll<HTMLImageElement>("[data-skeleton-image]").forEach((image) => {
      if (image.complete) image.classList.add("is-loaded");
    });
    syncAllTabs();

    return () => {
      observer.disconnect();
      document.removeEventListener("load", markImageReady, true);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("pointerdown", startHold);
      document.removeEventListener("pointerup", endHold);
      document.removeEventListener("pointercancel", endHold);
      window.removeEventListener("resize", onResize);
      reduceMotionQuery.removeEventListener("change", onMediaChange);
      if (raf) window.cancelAnimationFrame(raf);
      if (holdFrame) window.cancelAnimationFrame(holdFrame);
    };
  }, []);
}
