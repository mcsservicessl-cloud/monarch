import { useEffect } from "react";

export default function SmoothScrolling() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = null;
    let targetY = window.scrollY;
    let positionY = window.scrollY;
    let previousTime = 0;

    const stop = () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      frameId = null;
      previousTime = 0;
    };

    const isLocked = () => [document.body, document.documentElement].some(
      (element) => /hidden|clip/.test(window.getComputedStyle(element).overflowY),
    );

    const animate = (time) => {
      if (reducedMotion.matches || isLocked()) {
        stop();
        return;
      }

      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = Math.max(0, Math.min(targetY, maxY));
      const elapsed = previousTime ? Math.min(time - previousTime, 64) : 16.67;
      previousTime = time;
      const distance = targetY - positionY;

      if (Math.abs(distance) < 1) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        stop();
        return;
      }

      positionY += distance * (1 - Math.exp(-elapsed / 140));
      window.scrollTo({
        top: positionY,
        behavior: "instant",
      });
      frameId = window.requestAnimationFrame(animate);
    };

    const onWheel = (event) => {
      if (
        event.defaultPrevented || !event.cancelable || reducedMotion.matches ||
        event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY || isLocked()
      ) {
        stop();
        return;
      }

      // Leave form controls and scrollable panels to the browser.
      let element = event.target instanceof Element ? event.target : null;
      if (element?.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) {
        stop();
        return;
      }
      while (element && element !== document.body && element !== document.documentElement) {
        if (
          /auto|scroll/.test(window.getComputedStyle(element).overflowY) &&
          element.scrollHeight > element.clientHeight
        ) {
          stop();
          return;
        }
        element = element.parentElement;
      }

      const delta = event.deltaY * (
        event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? window.innerHeight : 1
      );
      if (frameId === null) {
        positionY = window.scrollY;
        targetY = positionY;
      }
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = Math.max(0, Math.min(targetY + delta, maxY));
      event.preventDefault();
      if (frameId === null) frameId = window.requestAnimationFrame(animate);
    };

    const interruptions = ["pointerdown", "touchstart", "keydown", "click", "popstate", "hashchange", "resize"];
    window.addEventListener("wheel", onWheel, { passive: false });
    interruptions.forEach((event) => window.addEventListener(event, stop, { passive: true }));
    reducedMotion.addEventListener("change", stop);

    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      interruptions.forEach((event) => window.removeEventListener(event, stop));
      reducedMotion.removeEventListener("change", stop);
    };
  }, []);

  return null;
}
