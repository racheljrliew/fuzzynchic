// Links from the former shop may lead inside one or more closed sections.
function revealGuideSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  let section = target.closest('details');
  if (!section) return;
  while (section) {
    section.open = true;
    section = section.parentElement.closest('details');
  }
  target.scrollIntoView({ block: 'start' });
}
window.addEventListener('hashchange', revealGuideSection);
revealGuideSection();
