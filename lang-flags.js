// Auto-loaded by Mintlify across all pages of docs.ipcrazy.com
// Renders crisp circular country flags matching ipcrazy.com on the language trigger and dropdown items.
(function () {
  if (typeof document === 'undefined') return;

  var CODE_TO_FLAG = {
    en: 'gb',
    es: 'es',
    de: 'de',
    fr: 'fr',
    ja: 'jp',
    pt: 'br',
    cn: 'cn',
    zh: 'cn',
    'zh-hans': 'cn',
    'zh-cn': 'cn',
    ko: 'kr',
  };

  var LABEL_TO_FLAG = {
    english: 'gb',
    'español': 'es',
    espanol: 'es',
    spanish: 'es',
    deutsch: 'de',
    german: 'de',
    'français': 'fr',
    francais: 'fr',
    french: 'fr',
    '日本語': 'jp',
    japanese: 'jp',
    'português': 'br',
    portugues: 'br',
    portuguese: 'br',
    '简体中文': 'cn',
    '中文': 'cn',
    chinese: 'cn',
    '한국어': 'kr',
    korean: 'kr',
  };

  var STYLE_ID = 'ipcrazy-docs-lang-flags-style';
  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.ipcrazy-doc-flag {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  flex: 0 0 18px;',
      '  width: 18px;',
      '  height: 18px;',
      '  border-radius: 9999px;',
      '  overflow: hidden;',
      '  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.16);',
      '  margin-right: 2px;',
      '  vertical-align: middle;',
      '}',
      '.dark .ipcrazy-doc-flag {',
      '  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22);',
      '}',
      '.ipcrazy-doc-flag-sprite {',
      '  display: inline-block;',
      '  flex: 0 0 20px;',
      '  width: 20px;',
      '  height: 15px;',
      '  background-image: url("/images/flags-7.5.0.webp");',
      '  background-size: 520px 390px;',
      '  background-repeat: no-repeat;',
      '  transform: scale(1.32);',
      '}',
    ].join('\n');
    document.head.appendChild(style);
  }

  function createFlagEl(countryCode) {
    var x = countryCode.charCodeAt(0) - 97;
    var y = countryCode.charCodeAt(1) - 97;
    var wrap = document.createElement('span');
    wrap.className = 'ipcrazy-doc-flag';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.setAttribute('data-ipcrazy-flag', countryCode);

    var sprite = document.createElement('span');
    sprite.className = 'ipcrazy-doc-flag-sprite';
    sprite.style.backgroundPosition = -x * 20 + 'px ' + -y * 15 + 'px';
    wrap.appendChild(sprite);
    return wrap;
  }

  function resolveFlagFromNode(el) {
    var id = (el.id || '').toLowerCase();
    var m = id.match(/localization-select-item-([a-z-]+)$/);
    if (m && CODE_TO_FLAG[m[1]]) return CODE_TO_FLAG[m[1]];

    var rawText = (el.textContent || '').trim().toLowerCase();
    if (LABEL_TO_FLAG[rawText]) return LABEL_TO_FLAG[rawText];

    var keys = Object.keys(LABEL_TO_FLAG);
    for (var i = 0; i < keys.length; i++) {
      if (rawText.indexOf(keys[i]) !== -1) return LABEL_TO_FLAG[keys[i]];
    }

    // Fallback for trigger button from current pathname prefix
    var seg = (window.location.pathname.split('/')[1] || 'en').toLowerCase();
    return CODE_TO_FLAG[seg] || 'gb';
  }

  function applyFlag(el) {
    if (!el) return;
    var flagCode = resolveFlagFromNode(el);
    if (!flagCode) return;
    var existing = el.querySelector(':scope > .ipcrazy-doc-flag');
    if (existing) {
      if (existing.getAttribute('data-ipcrazy-flag') === flagCode) return;
      existing.replaceWith(createFlagEl(flagCode));
      return;
    }
    el.insertBefore(createFlagEl(flagCode), el.firstChild);
  }

  function decorateAll() {
    ensureStyles();
    var triggers = document.querySelectorAll('[data-component-part="localization-select-trigger"]');
    for (var i = 0; i < triggers.length; i++) {
      applyFlag(triggers[i]);
    }
    var items = document.querySelectorAll('[data-component-part="localization-select-item"]');
    for (var j = 0; j < items.length; j++) {
      applyFlag(items[j]);
    }
  }

  var scheduled = false;
  function scheduleDecorate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      decorateAll();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', decorateAll);
  } else {
    decorateAll();
  }

  var observer = new MutationObserver(scheduleDecorate);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  window.addEventListener('popstate', scheduleDecorate);
})();
