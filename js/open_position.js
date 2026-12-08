(() => {
  const positionFile = 'Postdoctoral Position in Photonic Fault-Tolerant Quantum Computing Architectures.md';
  const positionUrl = new URL(`./docs/job_post/${encodeURIComponent(positionFile)}`, document.baseURI);
  const positionContent = document.getElementById('position-content');
  const positionStatus = document.getElementById('position-status');

  async function renderPosition() {
    try {
      const response = await fetch(positionUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      positionContent.innerHTML = marked.parse(await response.text());

      positionContent.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#')) link.href = new URL(href, positionUrl).href;
      });
      positionStatus.textContent = '';
    } catch (error) {
      positionStatus.textContent = window.location.protocol === 'file:'
        ? 'Open this page through the website or a local HTTP(S) server to load its Markdown description.'
        : `Could not load the position description: ${error.message}`;
    }
  }

  document.addEventListener('DOMContentLoaded', renderPosition);
})();
