// public/site-helper.js

(function () {
  "use strict";

  // Site configuration data
  const SITE_CONFIG = {
    officialUrl: "https://site-h5-leyu.com.cn",
    brandName: "乐鱼体育",
    noticeText: "本页面为官方信息展示页，所有内容仅供浏览参考。",
    badges: ["正版授权", "安全加密", "持续更新"]
  };

  // DOM ready helper
  function domReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  // Create a styled info card
  function createInfoCard() {
    const card = document.createElement("div");
    card.className = "site-helper-card";
    card.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      max-width: 320px;
      background: #ffffff;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      padding: 16px 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 14px;
      line-height: 1.5;
      color: #222;
      z-index: 9999;
      box-sizing: border-box;
    `;

    // Title line
    const title = document.createElement("div");
    title.style.cssText = "font-weight: 600; margin-bottom: 6px; color: #1a73e8;";
    title.textContent = SITE_CONFIG.brandName + " · 提示卡片";
    card.appendChild(title);

    // Notice paragraph
    const notice = document.createElement("p");
    notice.style.cssText = "margin: 0 0 10px 0; color: #555;";
    notice.textContent = SITE_CONFIG.noticeText;
    card.appendChild(notice);

    // Badge container
    const badgeContainer = document.createElement("div");
    badgeContainer.style.cssText = "display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px;";
    SITE_CONFIG.badges.forEach(function (text) {
      const badge = document.createElement("span");
      badge.style.cssText = `
        background: #e8f0fe;
        color: #1a73e8;
        border-radius: 20px;
        padding: 3px 10px;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: 0.3px;
      `;
      badge.textContent = text;
      badgeContainer.appendChild(badge);
    });
    card.appendChild(badgeContainer);

    // Access note
    const link = document.createElement("a");
    link.href = SITE_CONFIG.officialUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.cssText = `
      display: inline-block;
      margin-top: 4px;
      color: #1a73e8;
      text-decoration: none;
      border-bottom: 1px dashed #1a73e8;
    `;
    link.textContent = "访问 " + SITE_CONFIG.brandName;
    card.appendChild(link);

    // Close button
    const closeBtn = document.createElement("span");
    closeBtn.textContent = "✕";
    closeBtn.style.cssText = `
      position: absolute;
      top: 8px;
      right: 12px;
      cursor: pointer;
      color: #aaa;
      font-size: 16px;
      line-height: 1;
    `;
    closeBtn.addEventListener("click", function () {
      card.style.display = "none";
    });
    card.appendChild(closeBtn);

    document.body.appendChild(card);
  }

  // Optional: add a small floating badge to the page
  function addFloatingBadge() {
    const badge = document.createElement("div");
    badge.className = "site-helper-float-badge";
    badge.style.cssText = `
      position: fixed;
      bottom: 90px;
      right: 20px;
      background: #34a853;
      color: #fff;
      border-radius: 30px;
      padding: 6px 16px;
      font-size: 12px;
      font-weight: 500;
      box-shadow: 0 2px 6px rgba(0,0,0,0.15);
      z-index: 9998;
      cursor: default;
      letter-spacing: 0.5px;
    `;
    badge.textContent = "✅ " + SITE_CONFIG.brandName + " 已加载";
    document.body.appendChild(badge);
  }

  // Main initialization
  domReady(function () {
    createInfoCard();
    addFloatingBadge();
  });

})();