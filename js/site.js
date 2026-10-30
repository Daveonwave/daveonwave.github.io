// Mark the section currently being read; all navigation also works without JS.
const sectionLinks = document.querySelectorAll('.page-index a, .header-inner nav a');
const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    const current = sections.find(section => visible.has(section));
    if (!current) return;
    sectionLinks.forEach(link => {
      if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-110px 0px -55% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}
