/* ==========================================================================
   data/site-config.js — Глобальная конфигурация проекта Ogorod48 Face News
   При переносе на CMS/движок напрямую конвертируется в site.json / config.yaml
   ========================================================================== */
(function (global) {
  'use strict';

  var app = (global.OgorodApp = global.OgorodApp || {});

  app.config = {
    brandName: 'Ogorod48 Face News',
    brandTag: 'Ogorod48 Face News (Пародия)',
    slogan: 'Неофициальный вестник параллельной реальности',
    badge: '0% ПРАВДЫ',
    logoSrc: './media/logo-ogorod48.png',
    logoFallbackSrc: './media/logoogorod48.png',
    logoAlt: 'Ogorod48 Face News — сатирический вестник',
    weather: 'Липецк -3°C',
    tickerLabel: 'Вымысел дня',
    satireBadge: 'САТИРИЧЕСКАЯ ЗАМЕТКА • ВЫМЫСЕЛ',
    satireSubtext: 'Материал является художественной пародией. Все совпадения случайны.',
    homeSatireBadge: '0% ПРАВДЫ • ПАРОДИЯ',
    homeSatireSubtext: 'Все публикации на сайте являются художественным вымыслом (п. 4 ст. 1274 ГК РФ).',
    footerDisclaimerTitle: 'Дисклеймер • Пародийный некоммерческий проект',
    footerDisclaimerText:
      'Внимание! Сайт является художественной пародией и сатирическим проектом (п. 4 ст. 1274 ГК РФ). ' +
      'Все материалы, имена и события вымышлены, любые совпадения с реальными людьми, организациями и СМИ случайны. ' +
      'Проект носит исключительно некоммерческий характер и не имеет отношения к официальному порталу Gorod48.ru.',
    footerBottomText: 'Ogorod48 Face News — неофициальный вестник параллельной реальности (не является СМИ).',
    footerBottomBadge: '0% ПРАВДЫ • ПАРОДИЯ',
    rubrics: [
      { id: 'all', label: 'Все новости', accent: false },
      { id: 'video', label: 'Видео', accent: false },
      { id: 'society', label: 'Общество', accent: false },
      { id: 'incidents', label: 'Происшествия', accent: false },
      { id: 'sport', label: 'Спорт', accent: false },
      { id: 'politics', label: 'Политика', accent: false },
      { id: 'law', label: 'Суды и право', accent: true }
    ]
  };
})(window);
