/* ══════════════════════════════════════════════
   ATTous-Yennenga — Script partagé toutes pages
══════════════════════════════════════════════ */

// ── Marquer le lien actif dans la nav selon la page courante ──
(function() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul li a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === page) a.classList.add('active');
  });
})();

// ── Scroll reveal ──
const reveals = document.querySelectorAll('.reveal');
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
reveals.forEach(el => ro.observe(el));

// ── Menu hamburger mobile ──
const hamburger = document.querySelector('.hamburger');
if (hamburger) {
  hamburger.addEventListener('click', function() {
    const menu    = document.querySelector('nav ul');
    const actions = document.querySelector('.nav-actions');
    const isOpen  = menu.dataset.open === '1';
    if (!isOpen) {
      menu.dataset.open = '1';
      Object.assign(menu.style, {
        display:'flex', flexDirection:'column', position:'absolute',
        top:'68px', left:'0', right:'0',
        background:'white', padding:'16px 20px',
        borderBottom:'1px solid rgba(0,0,0,0.08)', zIndex:'100', gap:'4px'
      });
      if (actions) Object.assign(actions.style, {
        display:'flex', flexDirection:'column', position:'absolute',
        top:'68px', left:'0', right:'0',
        background:'white', padding:'0 20px 16px', zIndex:'99'
      });
    } else {
      menu.dataset.open = '0';
      menu.style.display = 'none';
      if (actions) actions.style.display = 'none';
    }
  });
}

// ── Formulaire de contact ──
const sendBtn = document.getElementById('sendBtn');
if (sendBtn) {
  sendBtn.addEventListener('click', function() {
    this.textContent = '✓ Message envoyé — Merci !';
    this.style.background = '#3A6B4A';
    setTimeout(() => {
      this.textContent = 'Envoyer le message';
      this.style.background = '';
    }, 3500);
  });
}
