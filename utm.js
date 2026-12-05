/* Repassa os parâmetros utm_* da URL da página para os links marcados com data-utm
   (CTAs de conversão, como o WhatsApp). Sem UTM na URL, nenhum link é alterado. */
(function () {
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'];

  // Anexa ao href os UTMs presentes em pageSearch. A query existente fica como está
  // (searchParams.set reescreveria o ?text= do WhatsApp) e chaves já presentes no destino não são sobrescritas.
  function addUtms(href, pageSearch) {
    var page = new URLSearchParams(pageSearch);
    var url;
    try { url = new URL(href); } catch (e) { return href; } // href inválido: deixa o link como está
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return href;
    var extra = UTM_KEYS
      .filter(function (key) { return page.get(key) && !url.searchParams.has(key); })
      .map(function (key) { return key + '=' + encodeURIComponent(page.get(key)); });
    if (!extra.length) return href;
    url.search = (url.search ? url.search + '&' : '') + extra.join('&');
    return url.href;
  }

  document.querySelectorAll('a[data-utm]').forEach(function (link) {
    var updated = addUtms(link.href, location.search);
    if (updated !== link.href) link.href = updated;
  });
})();
