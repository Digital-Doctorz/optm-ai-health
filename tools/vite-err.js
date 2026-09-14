(() => {
  const ov = document.querySelector('vite-error-overlay');
  let overlay = '';
  if (ov) {
    overlay = ov.shadowRoot ? ov.shadowRoot.innerText : ov.innerText;
  }
  const root = document.getElementById('root');
  return {
    overlay: (overlay || '').slice(0, 800),
    rootLen: root ? root.innerHTML.length : 0,
    h1: document.querySelectorAll('h1').length,
  };
})()
