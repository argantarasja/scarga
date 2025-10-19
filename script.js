document.addEventListener('DOMContentLoaded', () => {
  const buttons = Array.from(document.querySelectorAll('.nav-btn'));
  const slider = document.getElementById('slider');
  const year = document.getElementById('year');

  year.textContent = new Date().getFullYear();
  lucide.createIcons();

  // default load
  loadContent('scwa.html');

  buttons.forEach(btn => {
    btn.addEventListener('click', async () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      await loadContent(btn.dataset.target);
      slider.focus();
    });
  });

  async function loadContent(path) {
    try {
      slider.innerHTML = `<div class="card hint"><h3>Loading...</h3><p>Memuat konten...</p></div>`;
      const res = await fetch(path, { cache: 'no-cache' });
      if (!res.ok) throw new Error('Failed to fetch ' + path);
      const html = await res.text();
      slider.innerHTML = html;
      setTimeout(() => enhanceCards(slider), 80);
    } catch (err) {
      console.error(err);
      slider.innerHTML = `<div class="card hint"><h3>Error</h3><p>Tidak dapat memuat konten.</p></div>`;
    }
  }

  function enhanceCards(container) {
    container.querySelectorAll('[data-href]').forEach(el => {
      el.addEventListener('click', () => {
        const href = el.dataset.href;
        if (href && href !== '#') window.open(href, '_blank');
      });
    });

    container.querySelectorAll('.card').forEach((card, i) => {
      card.style.opacity = 0;
      card.style.transform = 'translateY(10px)';
      setTimeout(() => {
        card.style.transition = 'opacity .32s ease, transform .32s ease';
        card.style.opacity = 1;
        card.style.transform = 'translateY(0)';
      }, 60 * i);
    });
  }

  // drag-scroll behavior
  let isDown = false, startX, scrollLeft;
  slider.addEventListener('mousedown', e => {
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });
  slider.addEventListener('mouseleave', () => (isDown = false));
  slider.addEventListener('mouseup', () => (isDown = false));
  slider.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    slider.scrollLeft = scrollLeft - (x - startX) * 1.2;
  });
});
