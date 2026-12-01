/* Latitude Marketing: GA4 enquiry tracking.
   Events: click_to_call, click_email, click_message, social_click, gbp_click, form_submit.
   Mark click_to_call, click_email and form_submit as key events in GA4. */
(function () {
  if (window.__latLeadTrack) return;
  window.__latLeadTrack = true;
  function track(name, params) {
    var p = Object.assign({ page_path: location.pathname }, params || {});
    if (typeof window.gtag === 'function') window.gtag('event', name, p);
  }
  function where(el) {
    if (el.closest('header, nav, .nav, .navbar')) return 'header';
    if (el.closest('footer')) return 'footer';
    if (el.closest('.callbar, .mobile-cta, .sticky-cta, .mbar, [class*="sticky"]')) return 'sticky_bar';
    if (el.closest('#contact, .contact, form')) return 'contact';
    var sec = el.closest('section[id]');
    return sec ? sec.id : 'body';
  }
  function label(el) {
    return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = (a.getAttribute('href') || '').toLowerCase();
    var loc = where(a);
    if (href.indexOf('tel:') === 0) track('click_to_call', { link_location: loc, link_text: label(a) });
    else if (href.indexOf('mailto:') === 0) track('click_email', { link_location: loc });
    else if (href.indexOf('sms:') === 0 || /wa\.me|whatsapp\.com|m\.me\//.test(href)) track('click_message', { link_location: loc });
    else if (/facebook\.com|instagram\.com|tiktok\.com|linkedin\.com/.test(href)) track('social_click', { link_url: href, link_location: loc });
    else if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl|search\.google\.com\/local|g\.page/.test(href)) track('gbp_click', { action: href.indexOf('writereview') > -1 ? 'write_review' : 'view_maps', link_location: loc });
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || (f.checkValidity && !f.checkValidity())) return;
    if (f.matches && f.matches('[role="search"], .search, [data-no-track]')) return;
    track('form_submit', { form_id: f.id || f.getAttribute('name') || 'form', link_location: where(f) });
  }, true);
})();
