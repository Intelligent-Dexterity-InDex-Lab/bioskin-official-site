// Play muted demo loops only while they are on screen.
(function () {
  // Light / dark theme toggle.
  var tbtn = document.getElementById('theme-toggle');
  function syncLabel() {
    var dark = document.documentElement.dataset.theme === 'dark';
    var zh = document.documentElement.lang === 'zh-CN';
    tbtn.setAttribute('aria-label', dark ? (zh ? '切换到浅色' : 'Switch to light theme') : (zh ? '切换到深色' : 'Switch to dark theme'));
  }
  if (tbtn) {
    syncLabel();
    document.addEventListener('langchange', syncLabel);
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
        var zh = function () { return document.documentElement.lang === 'zh-CN'; };
        copy.textContent = zh() ? '已复制' : 'Copied';
        setTimeout(function () { copy.textContent = zh() ? '复制' : 'Copy'; }, 1800);
      });
    });
  }

  // Contact form: sent in the background through FormSubmit. Without JavaScript
  // the form still posts normally to the same service.
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    var send = form.querySelector('button[type="submit"]');
    var MSG = {
      sending: ['Sending…', '正在发送……'],
      sent: ['Message sent. We will reply by email.', '留言已发送，我们会通过邮件回复。'],
      failed: ['The message was not sent. Your text is still here: try again, or email ltao2@kennesaw.edu.',
               '留言没有发送成功，内容还保留在这里。请重试，或直接写邮件到 ltao2@kennesaw.edu。']
    };
    var state = '';
    var show = function (s) {
      state = s;
      status.dataset.state = s;
      status.textContent = s ? MSG[s][document.documentElement.lang === 'zh-CN' ? 1 : 0] : '';
    };
    document.addEventListener('langchange', function () { show(state); });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (send.disabled) { return; }
      var data = Object.fromEntries(new FormData(form));
      data._replyto = data.email;
      data.page_language = document.documentElement.lang;
      send.disabled = true;
      show('sending');
      fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (String(d.success) !== 'true') { throw new Error(d.message); }
        form.reset();
        show('sent');
      }).catch(function (e) {
        console.warn('Contact form:', e.message);
        show('failed');
      }).then(function () { send.disabled = false; });
    });
  }
})();
