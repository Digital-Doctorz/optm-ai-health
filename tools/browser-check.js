(() => {
  const h1 = document.querySelector('h1');
  const notFound = /page not found/i.test(document.body.innerText);
  const pageError = /this page failed to load/i.test(document.body.innerText);
  const imgs = [...document.querySelectorAll('img')];
  const brokenImgs = imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src);
  const garbled = (document.body.innerText.match(/ðŸ|â€|Ã—|â†/g) || []).length;
  return {
    url: location.href,
    title: document.title,
    h1: h1 ? h1.innerText.trim().slice(0, 120) : null,
    notFound,
    pageError,
    brokenImgs: brokenImgs.slice(0, 8),
    garbled,
  };
})()
