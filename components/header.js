/* ==========================================================================
   components/header.js — Мобильное меню (Drawer), Шапка, Рубрики, Тикер
   ========================================================================== */
(function (global) {
  'use strict';

  var app = (global.OgorodApp = global.OgorodApp || {});
  app.components = app.components || {};

  app.components.header = function (mountEl, ctx) {
    var cfg = app.config;
    var articles = app.articles || [];
    var esc = app.utils.escapeHtml;
    var isHome = ctx.page === 'home';
    var activeRubric = ctx.activeRubric || 'all';

    function rubricHref(rubricId) {
      return rubricId === 'all' ? './index.html' : './index.html?rubric=' + encodeURIComponent(rubricId);
    }

    var drawerStoriesHtml = articles
      .map(function (item) {
        var cat = item.drawerCat + (ctx.slug === item.slug ? ' • Сейчас читаете' : '');
        return (
          '<a href="./' + esc(item.slug) + '" class="ogorod-drawer__story">' +
            '<span class="ogorod-drawer__story-cat">' + esc(cat) + '</span>' +
            esc(item.shortTitle) +
          '</a>'
        );
      })
      .join('');

    if (!isHome) {
      drawerStoriesHtml +=
        '<a href="./index.html" class="ogorod-drawer__story">' +
          '<span class="ogorod-drawer__story-cat">Лента проекта</span>' +
          'Все вымышленные выпуски →' +
        '</a>';
    }

    var drawerCatsHtml = cfg.rubrics
      .map(function (r) {
        var activeCls = activeRubric === r.id ? ' class="ogorod-drawer__cat--active"' : '';
        return (
          '<a href="' + rubricHref(r.id) + '" data-rubric-link="' + esc(r.id) + '"' + activeCls + '>' +
            esc(r.label) +
          '</a>'
        );
      })
      .join('');

    var subnavHtml = cfg.rubrics
      .map(function (r) {
        var classes = ['ogorod-subnav__link'];
        if (activeRubric === r.id) {
          classes.push('ogorod-subnav__link--active');
        } else if (r.accent) {
          classes.push('ogorod-subnav__link--accent');
        }
        return (
          '<a href="' + rubricHref(r.id) + '" class="' + classes.join(' ') + '" data-rubric-link="' + esc(r.id) + '">' +
            esc(r.label) +
          '</a>'
        );
      })
      .join('<span class="ogorod-subnav__dot">•</span>');

    var tickerCardsHtml = articles
      .map(function (item) {
        var cardCls = 'ogorod-ticker__card' + (ctx.slug === item.slug ? ' ogorod-ticker__card--current' : '');
        return (
          '<a href="./' + esc(item.slug) + '" class="' + cardCls + '">' +
            '<div class="ogorod-ticker__title">' + esc(item.tickerTitle) + '</div>' +
            '<div class="ogorod-ticker__meta">' +
              '<span>' + esc(item.tickerCat) + '</span>' +
              '<span>' + esc(item.time) + '</span>' +
            '</div>' +
          '</a>'
        );
      })
      .join('');

    var logoAttrs =
      'src="' + esc(cfg.logoSrc) + '" ' +
      'onerror="this.onerror=null;this.src=\'' + esc(cfg.logoFallbackSrc) + '\';" ' +
      'alt="' + esc(cfg.logoAlt) + '"';

    mountEl.innerHTML =
      '<div class="ogorod-backdrop" id="ogorodDrawerBackdrop" onclick="ogorodToggleMobileMenu(false)"></div>' +
      '<aside class="ogorod-drawer" id="ogorodMobileDrawer" aria-label="Навигация по сатирическому проекту">' +
        '<div class="ogorod-drawer__header">' +
          '<div class="ogorod-drawer__brand">' +
            '<a href="./index.html" class="ogorod-header__logo-link" title="На главную ' + esc(cfg.brandName) + '">' +
              '<img ' + logoAttrs + ' class="ogorod-drawer__logo-img">' +
            '</a>' +
            '<div class="ogorod-drawer__meta-row">' +
              '<span class="ogorod-header__badge">' + esc(cfg.badge) + '</span>' +
              '<span class="ogorod-drawer__slogan">' + esc(cfg.slogan) + '</span>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="ogorod-header__icon-btn" onclick="ogorodToggleMobileMenu(false)" aria-label="Закрыть меню">✕</button>' +
        '</div>' +
        '<div class="ogorod-drawer__section">' +
          '<div class="ogorod-drawer__title">Главные материалы выпуска</div>' +
          drawerStoriesHtml +
        '</div>' +
        '<div class="ogorod-drawer__section">' +
          '<div class="ogorod-drawer__title">Рубрики</div>' +
          '<div class="ogorod-drawer__cats">' + drawerCatsHtml + '</div>' +
        '</div>' +
      '</aside>' +

      '<header class="ogorod-header">' +
        '<div class="ogorod-container ogorod-header__inner">' +
          '<div class="ogorod-header__left">' +
            '<button type="button" class="ogorod-header__icon-btn" onclick="ogorodToggleMobileMenu(true)" aria-label="Открыть меню">' +
              '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
                '<line x1="3" y1="6" x2="21" y2="6"></line>' +
                '<line x1="3" y1="12" x2="21" y2="12"></line>' +
                '<line x1="3" y1="18" x2="21" y2="18"></line>' +
              '</svg>' +
            '</button>' +
            '<div class="ogorod-header__brand">' +
              '<a href="./index.html" class="ogorod-header__logo-link" title="На главную ' + esc(cfg.brandTag) + '">' +
                '<img ' + logoAttrs + ' class="ogorod-header__logo-img">' +
              '</a>' +
              '<span class="ogorod-header__badge" title="Художественная пародия и вымысел">' + esc(cfg.badge) + '</span>' +
              '<span class="ogorod-header__slogan">' + esc(cfg.slogan) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="ogorod-header__right">' +
            '<span class="ogorod-header__weather">' + esc(cfg.weather) + '</span>' +
            '<a href="./index.html" class="ogorod-header__home-link" title="Все материалы выпуска">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
                '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>' +
                '<polyline points="9 22 9 12 15 12 15 22"></polyline>' +
              '</svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</header>' +

      '<nav class="ogorod-subnav" aria-label="Рубрики">' +
        '<div class="ogorod-container ogorod-subnav__list">' + subnavHtml + '</div>' +
      '</nav>' +

      '<section class="ogorod-ticker" aria-label="Главные сатирические материалы">' +
        '<div class="ogorod-container ogorod-ticker__inner">' +
          '<div class="ogorod-ticker__label"><span class="ogorod-ticker__dot"></span>' + esc(cfg.tickerLabel) + '</div>' +
          tickerCardsHtml +
        '</div>' +
      '</section>';
  };
})(window);
