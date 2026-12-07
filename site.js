// 全站共享脚本：导航折叠 + 平滑滚动 + 回到顶部 + 滚动淡入
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 标记 JS 可用：淡入隐藏态只在有 JS 时生效，脚本失效页面也不会空白
  document.documentElement.classList.add('has-js');

  // 导航折叠
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () { links.classList.toggle('open'); });
  }

  // 导航栏：点击指向当前页面的链接时平滑回到顶部，而不是刷新页面
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;
      var target = new URL(href, location.href);
      if (target.pathname === location.pathname) {
        e.preventDefault();
        if (links) links.classList.remove('open');
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  });

  // 回到顶部悬浮按钮
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle('show', window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  // 滚动淡入：自动给区块/卡片加 .reveal，进入视口后加 .in
  var targets = document.querySelectorAll('.reveal, .section-title, .card, .post-item, .hero .avatar, .hero h1, .hero .intro, .hero-actions, .about-card, .start-card');
  if (!('IntersectionObserver' in window) || reduceMotion || !targets.length) return;

  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    // 同一区块内的兄弟元素做阶梯延迟
    var siblings = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) {
      return c.classList && c.classList.contains('reveal');
    }) : [];
    var idx = siblings.indexOf(el);
    if (idx > 0) el.style.transitionDelay = (idx * 0.08) + 's';
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        // 入场动画结束后清掉阶梯延迟，避免影响 hover 手感
        setTimeout(function () { entry.target.style.transitionDelay = ''; }, 800);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function (el) { observer.observe(el); });
})();
