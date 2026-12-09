/* ==========================================================================
   components/footer.js — Контрастный юридический футер (п. 4 ст. 1274 ГК РФ)
   ========================================================================== */
(function (global) {
  'use strict';

  var app = (global.OgorodApp = global.OgorodApp || {});
  app.components = app.components || {};

  app.components.footer = function (mountEl) {
    var cfg = app.config;
    var esc = app.utils.escapeHtml;

    mountEl.innerHTML =
      '<footer class="ogorod-footer">' +
        '<div class="ogorod-container">' +
          '<div class="ogorod-footer__disclaimer" role="note" aria-label="Юридический дисклеймер">' +
            '<div class="ogorod-footer__disclaimer-title">' + esc(cfg.footerDisclaimerTitle) + '</div>' +
            '<p class="ogorod-footer__disclaimer-text">' + esc(cfg.footerDisclaimerText) + '</p>' +
          '</div>' +
          '<div class="ogorod-footer__bottom">' +
            '<span>' + esc(cfg.footerBottomText) + '</span>' +
            '<span class="ogorod-footer__badge">' + esc(cfg.footerBottomBadge) + '</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  };
})(window);
