/* ==========================================================================
   assets/app.js — Инициализатор компонентов и интерактива Ogorod48 Face News
   Полностью совместим с локальным запуском (file://) и GitHub Pages (https://)
   ========================================================================== */
(function (global) {
  'use strict';

  var app = (global.OgorodApp = global.OgorodApp || {});
  app.components = app.components || {};

  app.utils = {
    escapeHtml: function (str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    getQueryParam: function (name) {
      try {
        var params = new URLSearchParams(global.location.search || '');
        return params.get(name) || '';
      } catch (e) {
        return '';
      }
    },
    findArticle: function (slug) {
      var list = app.articles || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].slug === slug) return list[i];
      }
      return null;
    }
  };

  function getContext() {
    var body = document.body;
    var page = body.getAttribute('data-page') || 'home';
    var slug = body.getAttribute('data-slug') || '';
    var article = slug ? app.utils.findArticle(slug) : null;

    var activeRubric = 'all';
    var activeTag = '';

    if (page === 'home') {
      activeRubric = app.utils.getQueryParam('rubric') || 'all';
      activeTag = app.utils.getQueryParam('tag') || '';
    } else if (article) {
      activeRubric = body.getAttribute('data-rubric') || article.rubricId || 'all';
    }

    return {
      page: page,
      slug: slug,
      article: article,
      activeRubric: activeRubric,
      activeTag: activeTag
    };
  }

  function mountAll(ctx) {
    var nodes = document.querySelectorAll('[data-component]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var name = el.getAttribute('data-component');
      if (app.components && typeof app.components[name] === 'function') {
        app.components[name](el, ctx);
      }
    }
  }

  function updateHomeFilter(rubricId) {
    var ctx = getContext();
    ctx.activeRubric = rubricId || 'all';
    ctx.activeTag = '';

    try {
      var newUrl = ctx.activeRubric === 'all'
        ? './index.html'
        : './index.html?rubric=' + encodeURIComponent(ctx.activeRubric);
      if (global.location.protocol !== 'file:' && global.history && global.history.replaceState) {
        global.history.replaceState(null, '', newUrl);
      }
    } catch (e) {
      /* Безопасный фолбэк для file:// */
    }

    var headerMount = document.querySelector('[data-component="header"]');
    var feedMount = document.querySelector('[data-component="feed"]');
    if (headerMount && app.components.header) app.components.header(headerMount, ctx);
    if (feedMount && app.components.feed) app.components.feed(feedMount, ctx);

    global.ogorodToggleMobileMenu(false);
  }

  /* Глобальные UI-обработчики */
  global.ogorodSwitchTab = function (tab, btn) {
    document.querySelectorAll('.ogorod-sidebar__tab').forEach(function (button) {
      button.classList.remove('ogorod-sidebar__tab--active');
    });
    if (btn) {
      btn.classList.add('ogorod-sidebar__tab--active');
    }
    var pop = document.getElementById('ogorodFeedPopular');
    var com = document.getElementById('ogorodFeedCommented');
    if (pop) pop.style.display = tab === 'popular' ? 'block' : 'none';
    if (com) com.style.display = tab === 'commented' ? 'block' : 'none';
  };

  global.ogorodToggleFontSize = function () {
    var body = document.getElementById('ogorodArticleBody');
    if (body) {
      body.classList.toggle('ogorod-article__body--large');
    }
  };

  global.ogorodToggleMobileMenu = function (forceState) {
    var drawer = document.getElementById('ogorodMobileDrawer');
    var backdrop = document.getElementById('ogorodDrawerBackdrop');
    if (!drawer || !backdrop) return;

    var isOpen = typeof forceState === 'boolean'
      ? forceState
      : !drawer.classList.contains('ogorod-drawer--open');

    drawer.classList.toggle('ogorod-drawer--open', isOpen);
    backdrop.classList.toggle('ogorod-backdrop--open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  document.addEventListener('DOMContentLoaded', function () {
    var ctx = getContext();
    mountAll(ctx);

    /* Делегирование кликов по фильтрам и рубрикам на главной (без перезагрузки страницы) */
    document.addEventListener('click', function (event) {
      var filterBtn = event.target.closest('[data-rubric-filter]');
      if (filterBtn && document.body.getAttribute('data-page') === 'home') {
        event.preventDefault();
        updateHomeFilter(filterBtn.getAttribute('data-rubric-filter'));
        return;
      }

      var rubricLink = event.target.closest('[data-rubric-link]');
      if (rubricLink && document.body.getAttribute('data-page') === 'home') {
        event.preventDefault();
        updateHomeFilter(rubricLink.getAttribute('data-rubric-link'));
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        global.ogorodToggleMobileMenu(false);
      }
    });
  });
})(window);
