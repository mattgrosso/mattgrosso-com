// mattgrosso.com: www goes to the bare domain, and a folder serves its
// index.html (the S3 REST origin has no index documents of its own).
function handler(event) {
  var req = event.request;
  var host = req.headers.host && req.headers.host.value;
  if (host && host.indexOf('www.') === 0) {
    return { statusCode: 301, statusDescription: 'Moved Permanently',
      headers: { location: { value: 'https://' + host.slice(4) + req.uri } } };
  }
  // The orchid case's page is /orchids/; the singular gets you there too.
  if (req.uri === '/orchid' || req.uri.indexOf('/orchid/') === 0) {
    return { statusCode: 301, statusDescription: 'Moved Permanently', headers: { location: { value: '/orchids/' } } };
  }
  // Public Data Depot began here for a morning (2026-12-29) before it got its own domain.
  if (req.uri === '/data' || req.uri.indexOf('/data/') === 0) {
    return { statusCode: 301, statusDescription: 'Moved Permanently', headers: { location: { value: 'https://publicdatadepot.com/' + req.uri.slice(6) } } };
  }
  if (req.uri.endsWith('/')) req.uri += 'index.html';
  // A folder named without its slash: send them to the slash, or the page's
  // relative links (Brock's card's tree.png) resolve one level too high.
  else if (req.uri.split('/').pop().indexOf('.') === -1) {
    return { statusCode: 301, statusDescription: 'Moved Permanently', headers: { location: { value: req.uri + '/' } } };
  }
  return req;
}
