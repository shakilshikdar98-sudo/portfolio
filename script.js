(function () {
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('navLinks');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.getElementById('year').textContent = new Date().getFullYear();

  function loadImage(selector, names, alt) {
    var box = document.querySelector(selector);
    if (!box) return;
    var old = box.querySelector('img');
    if (old) old.remove();
    var img = document.createElement('img');
    img.alt = alt;
    var i = 0;
    img.onerror = function () {
      i++;
      if (i < names.length) { img.src = 'assets/' + names[i]; } else { img.remove(); }
    };
    img.src = 'assets/' + names[0];
    box.appendChild(img);
  }

  loadImage('.photo', ['profile.jpg', 'profile.jpeg', 'IMG_20261219_201625.jpg'], 'Portrait of Shakil Shikdar');
  loadImage('.banner', ['brand-banner.jpg', 'brand-banner.png', '1777924104709.png'], 'SANAF B2B PIROJPUR brand banner');
})();
