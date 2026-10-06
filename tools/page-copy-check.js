(() => {
  const h1 = document.querySelector('h1');
  const p = document.querySelector('main p, h1 + p, .leading-relaxed, section p');
  const body = document.body.innerText;
  const banned = (body.match(/\b(delve|leverage|utilize|seamless|revolutionary|transformative|cutting-edge|game-changing|comprehensive)\b/gi) || []);
  return {
    url: location.pathname,
    title: document.title,
    h1: h1 ? h1.innerText.trim().slice(0, 160) : null,
    sample: (p ? p.innerText : body).trim().slice(0, 280),
    notFound: /page not found/i.test(body),
    banned: [...new Set(banned)],
  };
})()
