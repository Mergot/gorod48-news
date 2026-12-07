function switchTab(tab, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const pop = document.getElementById('feed-popular');
  const com = document.getElementById('feed-commented');
  if (pop) pop.style.display = tab === 'popular' ? 'block' : 'none';
  if (com) com.style.display = tab === 'commented' ? 'block' : 'none';
}

function toggleFontSize() {
  const body = document.getElementById('articleBody');
  if (body) body.classList.toggle('large-text');
}

function toggleMobileMenu(forceState) {
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  if (!drawer || !backdrop) return;

  const isOpen = typeof forceState === 'boolean'
    ? forceState
    : !drawer.classList.contains('open');

  drawer.classList.toggle('open', isOpen);
  backdrop.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', e => e.preventDefault());
  });
});