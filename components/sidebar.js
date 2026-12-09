/* ==========================================================================
   components/sidebar.js — Левый сайдбар (ПОПУЛЯРНОЕ / КОММЕНТИРУЮТ)
   ========================================================================== */
(function (global) {
  'use strict';

  var app = (global.OgorodApp = global.OgorodApp || {});
  app.components = app.components || {};

  app.components.sidebar = function (mountEl, ctx) {
    var articles = (app.articles || []).slice();
    var esc = app.utils.escapeHtml;

    var byViews = articles.slice().sort(function (a, b) {
      return (b.viewsCount || 0) - (a.viewsCount || 0);
    });

    var byComments = articles.slice().sort(function (a, b) {
      return (b.commentsCount || 0) - (a.commentsCount || 0);
    });

    var popHtml = byViews
      .map(function (item) {
        var activeCls = ctx.slug === item.slug ? ' ogorod-sidebar__link--current' : '';
        return (
          '<div class="ogorod-sidebar__item">' +
            '<a href="./' + esc(item.slug) + '" class="ogorod-sidebar__link' + activeCls + '">' +
              esc(item.shortTitle) +
            '</a>' +
            '<div class="ogorod-sidebar__cat">' + esc(item.sidebarCat) + ' • ' + esc(item.views) + '</div>' +
          '</div>'
        );
      })
      .join('');

    var comHtml = byComments
      .map(function (item) {
        var activeCls = ctx.slug === item.slug ? ' ogorod-sidebar__link--current' : '';
        return (
          '<div class="ogorod-sidebar__item">' +
            '<a href="./' + esc(item.slug) + '" class="ogorod-sidebar__link' + activeCls + '">' +
              esc(item.shortTitleCommented || item.shortTitle) +
            '</a>' +
            '<div class="ogorod-sidebar__cat">' + esc(item.sidebarCat) + ' • ' + esc(String(item.commentsCount || 0)) + ' комм.</div>' +
          '</div>'
        );
      })
      .join('');

    mountEl.innerHTML =
      '<div class="ogorod-sidebar__tabs">' +
        '<button type="button" class="ogorod-sidebar__tab ogorod-sidebar__tab--active" onclick="ogorodSwitchTab(\'popular\', this)">ПОПУЛЯРНОЕ</button>' +
        '<button type="button" class="ogorod-sidebar__tab" onclick="ogorodSwitchTab(\'commented\', this)">КОММЕНТИРУЮТ</button>' +
      '</div>' +
      '<div id="ogorodFeedPopular" class="ogorod-sidebar__list">' + popHtml + '</div>' +
      '<div id="ogorodFeedCommented" class="ogorod-sidebar__list" style="display: none;">' + comHtml + '</div>';
  };
})(window);
