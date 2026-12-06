(() => {
  const body = document.body;
  if (!body || body.dataset.season !== 'winter') return;

  const sections = document.querySelectorAll('main .section');
  const ornaments = ['snowflake', 'tree', 'bauble', 'snowman'];

  sections.forEach((section, index) => {
    const ornament = document.createElement('span');
    const side = index % 2 === 0 ? 'right' : 'left';
    ornament.className = `seasonal-decoration seasonal-decoration--${ornaments[index % ornaments.length]} seasonal-decoration--${side}`;
    ornament.setAttribute('aria-hidden', 'true');
    section.appendChild(ornament);
  });

  const reveal = (section) => section.classList.add('seasonal-in-view');
  if (!('IntersectionObserver' in window)) {
    sections.forEach(reveal);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  sections.forEach((section) => observer.observe(section));
})();
