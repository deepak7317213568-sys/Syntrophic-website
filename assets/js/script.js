// Minimal JS – Bootstrap handles carousel, offcanvas & dropdowns.
(function () {
  document.documentElement.classList.add('js');

  // Preloader
  var loader = document.getElementById('sitePreloader');
  function hide() { if (loader) { loader.classList.add('done'); setTimeout(function () { loader.remove(); }, 700); } }
  window.addEventListener('load', function () { setTimeout(hide, 150); });
  setTimeout(hide, 3000); // safety net

  // Navbar background + back-to-top on scroll
  var nav = document.querySelector('.main-navbar'), top = document.getElementById('backToTop');
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', y > 30);
    if (top) top.classList.toggle('show', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Scroll reveal
  var items = document.querySelectorAll('[data-r]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // Enquiry form -> opens WhatsApp with the details filled in
  var f = document.getElementById('enquiryForm');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!f.checkValidity()) { f.classList.add('was-validated'); return; }
    var d = new FormData(f);
    var msg = 'Hello Ms. Monica, I would like to enquire about SyntropiqPrep.%0A' +
      'Name: ' + encodeURIComponent(d.get('name')) + '%0APhone: ' + encodeURIComponent(d.get('phone')) +
      '%0AEmail: ' + encodeURIComponent(d.get('email')) + '%0AProgramme: ' + encodeURIComponent(d.get('programme')) +
      '%0AMessage: ' + encodeURIComponent(d.get('message') || '-');
    window.open('https://wa.me/917983399153?text=' + msg, '_blank', 'noopener');
  });
})();

// Periodic table: show details for the tapped / hovered element
(function () {
  var grid = document.getElementById('ptGrid'); if (!grid) return;
  var sym = document.getElementById('ptSym'), nm = document.getElementById('ptName'), meta = document.getElementById('ptMeta'), cur = null;
  function show(b) {
    if (!b || b === cur) return;
    if (cur) cur.classList.remove('on'); cur = b; b.classList.add('on');
    sym.className = 'pt-sym c-' + b.dataset.c;
    sym.innerHTML = '<small>' + b.dataset.z + '</small>' + b.dataset.s;
    nm.textContent = b.dataset.n;
    meta.textContent = 'Atomic mass ' + b.dataset.m + ' · ' + b.dataset.cn;
  }
  grid.addEventListener('click', function (e) { show(e.target.closest('button.el')); });
  grid.addEventListener('mouseover', function (e) { show(e.target.closest('button.el')); });
  grid.addEventListener('focusin', function (e) { show(e.target.closest('button.el')); });
})();
