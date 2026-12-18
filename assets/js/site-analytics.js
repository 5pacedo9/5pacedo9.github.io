(() => {
  const id = document.currentScript.dataset.measurementId;
  if (!id || navigator.globalPrivacyControl || navigator.doNotTrack === "1" || window["ga-disable-" + id]) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  // No analytics cookies in the EEA, the UK or Switzerland.
  gtag("consent", "default", {
    analytics_storage: "denied",
    region: [
      "AT", "BE", "BG", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI",
      "FR", "GB", "GR", "HR", "HU", "IE", "IS", "IT", "LI", "LT", "LU",
      "LV", "MT", "NL", "NO", "PL", "PT", "RO", "SE", "SI", "SK"
    ]
  });
  gtag("js", new Date());
  gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer.split(/[?#]/)[0]
  });

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(tag);

  // GA4 enhanced measurement already handles outbound links. Keep section
  // fragments on internal links so each portfolio shortcut is distinguishable.
  function recordLink(event) {
    if (event.button !== (event.type === "auxclick" ? 1 : 0)) return;
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    if (link.protocol === "mailto:") {
      // Count the action without sending the address or the subject.
      gtag("event", "email_click");
      return;
    }
    if (link.origin !== location.origin) return;
    gtag("event", "internal_link_click", {
      link_url: link.origin + link.pathname + link.hash,
      link_text: (link.getAttribute("aria-label") || link.textContent).trim().slice(0, 100),
      link_id: link.id || link.hash.slice(1),
      link_domain: link.hostname
    });
  }
  document.addEventListener("click", recordLink, true);
  document.addEventListener("auxclick", recordLink, true);
})();
