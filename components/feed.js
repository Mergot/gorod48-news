/* ==========================================================================
   components/feed.js — Главная лента новостей с живой фильтрацией по рубрикам и тегам
   ========================================================================== */
(function (global) {
  'use strict';

  var app = (global.OgorodApp = global.OgorodApp || {});
  app.components = app.components || {};

  app.components.feed = function (mountEl, ctx) {
    var cfg = app.config;
    var articles = app.articles || [];
    var esc = app.utils.escapeHtml;
    var activeRubric = ctx.activeRubric || 'all';
    var activeTag = ctx.activeTag || '';

    var filtered = articles.filter(function (item) {
      var rubricMatch =
        activeRubric === 'all' ||
        (item.rubrics && item.rubrics.indexOf(activeRubric) !== -1) ||
        item.rubricId === activeRubric;
      var tagMatch =
        !activeTag ||
        (item.tags && item.tags.some(function (t) {
          return t.toLowerCase() === activeTag.toLowerCase();
        }));
      return rubricMatch && tagMatch;
    });

    var headingText = 'Главные новости параллельной реальности';
    if (activeTag) {
      headingText = 'Материалы по тегу: #' + activeTag;
    } else if (activeRubric !== 'all') {
      var found = cfg.rubrics.filter(function (r) { return r.id === activeRubric; })[0];
      if (found) {
        headingText = 'Рубрика: ' + found.label;
      }
    }

    var filterBarHtml = cfg.rubrics
      .map(function (r) {
        var cls = 'ogorod-feed__filter-btn' + (activeRubric === r.id && !activeTag ? ' ogorod-feed__filter-btn--active' : '');
        return (
          '<button type="button" class="' + cls + '" data-rubric-filter="' + esc(r.id) + '">' +
            esc(r.label) +
          '</button>'
        );
      })
      .join('');

    var resetNotice = activeTag
      ? '<div class="ogorod-feed__active-tag">' +
          '<span>Показаны вымышленные заметки с тегом <strong>#' + esc(activeTag) + '</strong> (' + filtered.length + ')</span>' +
          '<button type="button" class="ogorod-feed__reset-btn" data-rubric-filter="all">Показать все</button>' +
        '</div>'
      : '';

    var cardsHtml = filtered.length
      ? filtered
          .map(function (item) {
            return (
              '<article class="ogorod-news-card">' +
                '<div class="ogorod-news-card__meta">' +
                  '<span class="ogorod-article__rubric">' + esc(item.rubric) + '</span>' +
                  '<span>' + esc(item.time) + '</span>' +
                  '<span>• ' + esc(item.views) + ' ' + esc(item.viewsWord) + '</span>' +
                '</div>' +
                '<a href="./' + esc(item.slug) + '" class="ogorod-news-card__title">' +
                  esc(item.title) +
                '</a>' +
                '<p class="ogorod-news-card__lead">' +
                  esc(item.lead) +
                '</p>' +
                '<div class="ogorod-news-card__footer">' +
                  '<a href="./' + esc(item.slug) + '">' + esc(item.cta) + '</a>' +
                '</div>' +
              '</article>'
            );
          })
          .join('')
      : '<div class="ogorod-feed__empty">' +
          '<p>В этой рубрике пока нет вымышленных материалов.</p>' +
          '<button type="button" class="ogorod-feed__reset-btn" data-rubric-filter="all">Вернуться ко всем новостям</button>' +
        '</div>';

    mountEl.innerHTML =
      '<h1 class="ogorod-feed__heading">' + esc(headingText) + '</h1>' +
      '<div class="ogorod-satire-banner ogorod-satire-banner--top" role="note" aria-label="Предупреждение о сатирическом проекте">' +
        '<span class="ogorod-satire-banner__badge">' + esc(cfg.homeSatireBadge) + '</span>' +
        '<span class="ogorod-satire-banner__text">' + esc(cfg.homeSatireSubtext) + '</span>' +
      '</div>' +
      '<div class="ogorod-feed__filters" role="group" aria-label="Фильтр по рубрикам">' + filterBarHtml + '</div>' +
      resetNotice +
      '<div class="ogorod-feed__list">' + cardsHtml + '</div>';
  };
})(window);
