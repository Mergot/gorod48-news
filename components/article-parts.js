/* ==========================================================================
   components/article-parts.js — Мета-блок статьи, плашки вымысла и теги
   ========================================================================== */
(function (global) {
  'use strict';

  var app = (global.OgorodApp = global.OgorodApp || {});
  app.components = app.components || {};

  app.components['article-meta'] = function (mountEl, ctx) {
    var item = ctx.article;
    var esc = app.utils.escapeHtml;
    if (!item) return;

    var rubricHref = item.rubricId
      ? './index.html?rubric=' + encodeURIComponent(item.rubricId)
      : './index.html';

    mountEl.innerHTML =
      '<div class="ogorod-article__meta-top">' +
        '<a href="' + rubricHref + '" class="ogorod-article__rubric">' + esc(item.rubric) + '</a>' +
        '<div class="ogorod-article__meta-right">' +
          '<span class="ogorod-article__views">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
              '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>' +
              '<circle cx="12" cy="12" r="3"></circle>' +
            '</svg>' +
            '<span>' + esc(item.views) + '</span>' +
          '</span>' +
          '<span>' + esc(item.time) + '</span>' +
          '<button type="button" class="ogorod-article__font-btn" onclick="ogorodToggleFontSize()" title="Изменить размер шрифта">A+</button>' +
        '</div>' +
      '</div>';
  };

  app.components['satire-banner'] = function (mountEl) {
    var cfg = app.config;
    var esc = app.utils.escapeHtml;
    var position = mountEl.getAttribute('data-position') || 'top';
    var variant = mountEl.getAttribute('data-variant') || 'article';
    var modClass = position === 'bottom' ? 'ogorod-satire-banner--bottom' : 'ogorod-satire-banner--top';

    var badgeText = variant === 'home' ? cfg.homeSatireBadge : cfg.satireBadge;
    var subText = variant === 'home' ? cfg.homeSatireSubtext : cfg.satireSubtext;

    mountEl.innerHTML =
      '<div class="ogorod-satire-banner ' + modClass + '" role="note" aria-label="Предупреждение о сатирическом характере материала">' +
        '<span class="ogorod-satire-banner__badge">' + esc(badgeText) + '</span>' +
        '<span class="ogorod-satire-banner__text">' + esc(subText) + '</span>' +
      '</div>';
  };

  app.components['article-tags'] = function (mountEl, ctx) {
    var item = ctx.article;
    var esc = app.utils.escapeHtml;
    if (!item || !item.tags || !item.tags.length) return;

    var tagsHtml = item.tags
      .map(function (tag) {
        return (
          '<a href="./index.html?tag=' + encodeURIComponent(tag) + '" class="ogorod-article__tag">' +
            esc(tag) +
          '</a>'
        );
      })
      .join('');

    mountEl.innerHTML = '<div class="ogorod-article__tags">' + tagsHtml + '</div>';
  };
})(window);
