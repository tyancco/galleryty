/* GALLERY TY — galleryty.com */
(function () {
  'use strict';

  var nav = document.querySelector('[data-nav]');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var btn = nav.querySelector('[data-menu-btn]');
    if (btn) {
      btn.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  /* reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------- archive filter ---------------- */
  var grid = document.querySelector('[data-grid]');
  if (grid) {
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.ex-card'));
    var empty = document.querySelector('[data-empty]');

    function applyFilter(key) {
      var shown = 0;
      cards.forEach(function (c) {
        var hit = key === 'all' || c.getAttribute('data-year') === key;
        c.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      document.querySelectorAll('.year-head').forEach(function (h) {
        h.style.display = (key === 'all' || h.getAttribute('data-year') === key) ? '' : 'none';
      });
      chips.forEach(function (c) {
        c.classList.toggle('is-on', c.getAttribute('data-filter') === key);
      });
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var key = c.getAttribute('data-filter');
        applyFilter(key);
        if (history.replaceState) {
          history.replaceState(null, '', key === 'all' ? location.pathname : '?year=' + key);
        }
      });
    });
    var param = new URLSearchParams(location.search).get('year');
    if (param) applyFilter(param);

    /* ---------------- detail overlay ---------------- */
    var overlay = document.querySelector('[data-overlay]');
    var body = document.querySelector('[data-overlay-body]');
    var closeBtn = overlay ? overlay.querySelector('[data-close]') : null;
    var prevBtn = overlay ? overlay.querySelector('[data-prev]') : null;
    var nextBtn = overlay ? overlay.querySelector('[data-next]') : null;
    var current = -1;
    var lastFocus = null;

    function visibleCards() {
      return cards.filter(function (c) { return c.style.display !== 'none'; });
    }

    function open(slug, push) {
      var src = document.getElementById('detail-' + slug);
      if (!src || !overlay || !body) return;
      lastFocus = document.activeElement;
      body.innerHTML = '';
      var node = src.cloneNode(true);
      node.hidden = false;
      node.removeAttribute('id');
      body.appendChild(node);
      overlay.hidden = false;
      requestAnimationFrame(function () { overlay.classList.add('is-open'); });
      document.body.style.overflow = 'hidden';
      overlay.scrollTop = 0;
      current = visibleCards().findIndex(function (c) { return c.getAttribute('data-slug') === slug; });
      if (push && history.replaceState) history.replaceState(null, '', '#' + slug);
      var t = overlay.querySelector('.dt-title');
      if (t) { t.setAttribute('tabindex', '-1'); t.focus(); }
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function close() {
      if (!overlay) return;
      overlay.classList.remove('is-open');
      setTimeout(function () {
        overlay.hidden = true;
        body.innerHTML = '';
      }, 240);
      document.body.style.overflow = '';
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    function step(dir) {
      var list = visibleCards();
      if (!list.length) return;
      current = (current + dir + list.length) % list.length;
      var slug = list[current].getAttribute('data-slug');
      open(slug, true);
    }

    cards.forEach(function (card) {
      var b = card.querySelector('.ex-btn');
      if (!b) return;
      b.addEventListener('click', function () {
        open(card.getAttribute('data-slug'), true);
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });
    document.addEventListener('keydown', function (e) {
      if (!overlay || overlay.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });

    if (location.hash) {
      var slug = location.hash.replace('#', '');
      var target = document.getElementById(slug);
      if (target && target.classList.contains('ex-card')) {
        open(slug, false);
      }
    }
  }

  /* ---------------- newsletter ---------------- */
  var forms = document.querySelectorAll('[data-newsletter]');
  Array.prototype.forEach.call(forms, function (form) {
    var msg = form.querySelector('.nl-msg'),
        btn = form.querySelector('.nl-btn'),
        email = form.querySelector('input[type="email"]'),
        consent = form.querySelector('input[type="checkbox"]'),
        busy = false;

    function show(text, kind) {
      if (!msg) return;
      msg.textContent = text;
      msg.className = 'nl-msg' + (kind ? ' is-' + kind : '');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var value = (email && email.value || '').trim(),
          action = form.getAttribute('data-form-action'),
          eE = form.getAttribute('data-entry-email'),
          eC = form.getAttribute('data-entry-consent'),
          cv = form.getAttribute('data-consent-value') || '동의';

      if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(value)) {
        show('이메일 주소를 정확히 입력해 주세요.', 'err');
        if (email) email.focus();
        return;
      }
      if (consent && !consent.checked) {
        show('개인정보 수집·이용에 동의해 주셔야 구독할 수 있습니다.', 'err');
        consent.focus();
        return;
      }
      if (!action || !eE) {
        show('지금은 구독 신청을 받을 수 없습니다. official@tyanc.net으로 연락 주세요.', 'err');
        return;
      }
      busy = true;
      if (btn) btn.disabled = true;
      show('신청 중…');
      var body = new URLSearchParams();
      body.append(eE, value);
      if (eC) body.append(eC, cv);
      fetch(action, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      }).then(function () {
        show('구독 신청이 완료되었습니다. 새 소식이 준비되면 메일로 전해드릴게요.', 'ok');
        form.reset();
      }).catch(function () {
        show('신청을 마치지 못했습니다. 잠시 후 다시 시도해 주세요.', 'err');
      }).finally(function () {
        busy = false;
        if (btn) btn.disabled = false;
      });
    });
  });
})();
