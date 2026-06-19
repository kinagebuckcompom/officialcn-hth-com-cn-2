// public/site-helper.js
(function() {
  'use strict';

  // --- Configuration ---
  var SITE_URL = 'https://officialcn-hth.com.cn';
  var KEYWORDS = ['华体会', '体育赛事', '在线娱乐', '官方入口', '华体会平台'];
  var BANNER_COLORS = ['#1a73e8', '#e37400', '#0d8043', '#8f0e0e', '#5c6bc0'];

  // --- Data structures (simulated) ---
  var tipsData = [
    { id: 1, text: '欢迎访问我们的官方站点，请认准唯一地址：' + SITE_URL, type: 'info' },
    { id: 2, text: '所有活动与资讯以官网' + SITE_URL + '最新公告为准。', type: 'warning' },
    { id: 3, text: '如需帮助，请通过官网客服通道联系我们。', type: 'success' }
  ];

  var keywordBadgeData = KEYWORDS.map(function(kw, idx) {
    return { label: kw, color: BANNER_COLORS[idx % BANNER_COLORS.length] };
  });

  // --- DOM helpers (no library) ---
  function createElement(tag, attrs, inner) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function(key) {
        if (key === 'className') {
          el.className = attrs[key];
        } else if (key === 'style' && typeof attrs[key] === 'object') {
          Object.assign(el.style, attrs[key]);
        } else {
          el.setAttribute(key, attrs[key]);
        }
      });
    }
    if (inner !== undefined) {
      el.innerHTML = inner;
    }
    return el;
  }

  function appendToBody(element) {
    document.body.appendChild(element);
  }

  // --- Generate tip cards ---
  function buildTipCards() {
    var container = createElement('div', {
      className: 'site-helper-tips',
      style: {
        position: 'fixed',
        top: '10px',
        right: '10px',
        maxWidth: '320px',
        zIndex: '9999',
        fontFamily: 'Arial, sans-serif',
        fontSize: '14px'
      }
    });

    tipsData.forEach(function(tip) {
      var card = createElement('div', {
        className: 'tip-card',
        style: {
          background: tip.type === 'info' ? '#e3f2fd' : (tip.type === 'warning' ? '#fff3e0' : '#e8f5e9'),
          borderLeft: '4px solid ' + (tip.type === 'info' ? '#1a73e8' : (tip.type === 'warning' ? '#e37400' : '#2e7d32')),
          borderRadius: '4px',
          padding: '10px 14px',
          marginBottom: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          color: '#333'
        }
      });
      card.textContent = tip.text;
      container.appendChild(card);
    });

    appendToBody(container);
  }

  // --- Generate keyword badges ---
  function buildKeywordBadges() {
    var badgeContainer = createElement('div', {
      className: 'site-helper-badges',
      style: {
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        zIndex: '9999'
      }
    });

    keywordBadgeData.forEach(function(item) {
      var badge = createElement('span', {
        className: 'keyword-badge',
        style: {
          display: 'inline-block',
          padding: '6px 12px',
          borderRadius: '20px',
          backgroundColor: item.color,
          color: '#fff',
          fontSize: '13px',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
        }
      });
      badge.textContent = item.label;
      badgeContainer.appendChild(badge);
    });

    appendToBody(badgeContainer);
  }

  // --- Generate access instructions (minimal) ---
  function buildAccessInstructions() {
    var instr = createElement('div', {
      className: 'site-helper-instructions',
      style: {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        maxWidth: '280px',
        background: '#f5f5f5',
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '13px',
        color: '#444',
        lineHeight: '1.5',
        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
        zIndex: '9998'
      }
    });
    instr.innerHTML = '<b>访问说明</b><br>请通过官网 ' + SITE_URL + ' 进入华体会平台。<br>确保网络环境安全，谨防仿冒站点。';
    appendToBody(instr);
  }

  // --- Dummy seed-driven variation (ab7210fcecff2030) - affects order/style ---
  var seedOffset = 0;
  var seedStr = 'ab7210fcecff2030';
  for (var i = 0; i < seedStr.length; i++) {
    seedOffset += seedStr.charCodeAt(i);
  }

  // Slight variation based on seed (just for non-deterministic feel)
  function applySeedVariation() {
    // If seed offset is even, swap badge and tip positions (left/right)
    if (seedOffset % 2 === 0) {
      var badgeEl = document.querySelector('.site-helper-badges');
      var tipEl = document.querySelector('.site-helper-tips');
      if (badgeEl && tipEl) {
        badgeEl.style.left = 'auto';
        badgeEl.style.right = '20px';
        tipEl.style.right = 'auto';
        tipEl.style.left = '10px';
      }
    }
  }

  // --- Initialization ---
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        buildTipCards();
        buildKeywordBadges();
        buildAccessInstructions();
        applySeedVariation();
      });
    } else {
      buildTipCards();
      buildKeywordBadges();
      buildAccessInstructions();
      applySeedVariation();
    }
  }

  init();

})();