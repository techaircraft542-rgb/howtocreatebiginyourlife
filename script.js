// Handle CTA clicks and optional analytics/Meta Pixel tracking.
document.addEventListener("DOMContentLoaded", () => {
  const ctaElements = document.querySelectorAll("[data-cta-btn]");

  ctaElements.forEach((el) => {
    el.addEventListener("click", (e) => {
      const targetUrl = el.getAttribute("href");
      if (!targetUrl || targetUrl === "#") {
        e.preventDefault();
        return;
      }

      if (typeof window.gtag === "function") {
        window.gtag("event", "join_now_click", { destination: el.href });
      }

      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead");

        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
          e.preventDefault();
          const finalUrl = el.href;
          setTimeout(() => {
            window.location.href = finalUrl;
          }, 150);
        }
      }
    });
  });
});
