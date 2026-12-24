// Play muted demo loops only while they are on screen.
(function () {
  // Light / dark theme toggle.
  var tbtn = document.getElementById('theme-toggle');
  function syncLabel() {
    var dark = document.documentElement.dataset.theme === 'dark';
    tbtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (tbtn) {
    syncLabel();
    tbtn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncLabel();
    });
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vids = document.querySelectorAll('video[data-autoplay]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (v.preload === 'none') { v.preload = 'auto'; }
          if (!reduce) { v.play().catch(function () {}); }
        } else { v.pause(); }
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) {
      if (reduce) { v.controls = true; }
      io.observe(v);
    });
  }

  // YouTube embed only after the visitor asks for it.
  document.querySelectorAll('.yt').forEach(function (box) {
    var btn = box.querySelector('.yt-play');
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + box.dataset.yt + '?autoplay=1&rel=0';
      f.title = 'How to make your own Bio-Skin tactile sensor';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      box.replaceChildren(f);
    });
  });

  // Copy BibTeX.
  var copy = document.getElementById('copy-bib');
  if (copy) {
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(document.getElementById('bib').textContent).then(function () {
        copy.textContent = 'Copied';
        setTimeout(function () { copy.textContent = 'Copy'; }, 1800);
      });
    });
  }
})();
