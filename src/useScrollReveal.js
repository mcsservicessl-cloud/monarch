import { useEffect } from "react";
import "./ScrollReveal.css";

const revealTargets = {
  home: "section:not(.monarch-hero):not(.dynasty-gallery-section), .dynasty-gallery-heading, .dynasty-gallery-grid",
  weddings: ".weddings-page-intro, .weddings-venue-row, .weddings-quotation",
  dynasty: ".dynasty-restaurant-intro, .dynasty-restaurant-why, .dynasty-restaurant-private",
  patisserie: ".patisserie-main",
  about: ".about-row",
  contact: ".contact-section, .contact-map",
};

export default function useScrollReveal(page) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !revealTargets[page]) return undefined;
    const root = document.querySelector(".site-main");
    if (!root) return undefined;

    // Animate the gallery contents separately so its fixed lightbox stays
    // anchored to the viewport rather than to a transformed section.
    const targets = [...root.querySelectorAll(revealTargets[page])];
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer;

    const reset = () => {
      observer?.disconnect();
      targets.forEach((target) => target.removeAttribute("data-scroll-reveal"));
    };

    const observeSections = () => {
      reset();
      if (motionPreference.matches) return;

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.target.dataset.scrollReveal !== "pending") return;
          entry.target.dataset.scrollReveal = "visible";
          observer.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -32px 0px", threshold: 0.01 });

      targets.forEach((target) => {
        const bounds = target.getBoundingClientRect();
        // Keep the homepage's initial viewport immediate. Inner-page content
        // fades in on arrival, then subsequent sections reveal on scrolling.
        if (page === "home" && bounds.top < window.innerHeight && bounds.bottom > 0) return;
        target.dataset.scrollReveal = "pending";
        observer.observe(target);
      });
    };

    const revealFocusedSection = (event) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest('[data-scroll-reveal="pending"]');
      if (target && root.contains(target)) {
        target.removeAttribute("data-scroll-reveal");
        observer?.unobserve(target);
      }
    };

    observeSections();
    motionPreference.addEventListener("change", observeSections);
    root.addEventListener("focusin", revealFocusedSection);
    return () => {
      reset();
      motionPreference.removeEventListener("change", observeSections);
      root.removeEventListener("focusin", revealFocusedSection);
    };
  }, [page]);
}
