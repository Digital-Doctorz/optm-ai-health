(() => {
  const links = [...document.querySelectorAll('a')]
    .map((a) => a.getAttribute('href') || '')
    .filter((h) => h.startsWith('/blog/'));
  return { count: links.length, sample: links.slice(0, 6) };
})()
