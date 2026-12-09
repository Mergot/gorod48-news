/* ==========================================================================
   components/related.js — Блок перелинковки «Другие материалы выпуска»
   Автоматически исключает текущую статью и подтягивает все остальные из реестра
   ========================================================================== */
(function (global) {
  'use strict';

  var app = (global.OgorodApp = global.OgorodApp || {});
  app.components = app.components || {};

  app.components.related = function (mountEl, ctx) {
    var articles = app.articles || [];
    var esc = app.utils.escapeHtml;

    var others = articles.filter(function (item) {
      return item.slug !== ctx.slug;
    });

    if (!others.length) return;

    var cardsHtml = others
      .map(function (item) {
        return (
          '<a href="./' + esc(item.slug) + '" class="ogorod-related__card">' +
            '<div>' +
              '<div class="ogorod-related__cat">' + esc(item.rubric) + '</div>' +
              '<div class="ogorod-related__title">' + esc(item.shortTitle) + '</div>' +
            '</div>' +
            '<div class="ogorod-related__meta">' +
              esc(item.views) + ' ' + esc(item.viewsWord) + ' • ' + esc(item.commentsStat) +
            '</div>' +
          '</a>'
        );
      })
      .join('');

    mountEl.innerHTML =
      '<section class="ogorod-related" aria-label="Другие сатирические материалы">' +
        '<div class="ogorod-related__header">' +
          '<span>Другие материалы выпуска</span>' +
          '<a href="./index.html" class="ogorod-related__all">Все новости →</a>' +
        '</div>' +
        '<div class="ogorod-related__grid">' + cardsHtml + '</div>' +
      '</section>';
  };
})(window);
