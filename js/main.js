/**
 * WebNav Hub — 交互逻辑
 * 现代 DOM API：<template> 克隆、DocumentFragment、replaceChildren、
 * <hidden> 属性过滤、CSS scroll-target-group + :target-current（带 IntersectionObserver 回退）、
 * CSS scroll-state 容器查询（带 IntersectionObserver 回退）、ResizeObserver。
 */
(() => {
  "use strict";

  if (typeof linkData === "undefined") {
    console.error("linkData 未定义：请确认 js/data.js 在 js/main.js 之前加载。");
    return;
  }

  const nav = document.getElementById("category-nav");
  const navList = nav.querySelector(".nav-list");
  const main = document.getElementById("main");
  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("search-input");
  const searchStatus = document.getElementById("search-status");
  const sentinel = document.querySelector(".scroll-sentinel");

  const templates = {
    navItem: document.getElementById("nav-item-template"),
    category: document.getElementById("category-template"),
    link: document.getElementById("link-template"),
  };

  const normalize = (text) => text.normalize("NFKC").toLowerCase();

  /** 渲染后建立的检索索引：{ section, items: [{ item, name }] }[] */
  const searchIndex = [];

  /* ---------------------------------------------------------------------
     渲染：用 <template> + DocumentFragment 一次性构建所有分类与卡片
     --------------------------------------------------------------------- */
  function renderNavigation(data) {
    const navFragment = document.createDocumentFragment();
    const mainFragment = document.createDocumentFragment();

    for (const [categoryId, category] of Object.entries(data)) {
      // --- 吸顶导航里的分类入口 ---
      const navItem = templates.navItem.content.cloneNode(true);
      const navLink = navItem.querySelector("a");
      navLink.href = `#${categoryId}`;
      navLink.textContent = category.title;
      navFragment.append(navItem);

      // --- 主内容里的分类分区 ---
      const categoryFragment = templates.category.content.cloneNode(true);
      const section = categoryFragment.querySelector("section");
      section.id = categoryId;
      categoryFragment.querySelector(".category-title").textContent = category.title;

      const grid = categoryFragment.querySelector(".link-grid");
      const linkFragment = document.createDocumentFragment();
      const items = [];

      for (const link of category.links) {
        const linkFragmentItem = templates.link.content.cloneNode(true);
        const item = linkFragmentItem.querySelector(".link-item");
        const icon = linkFragmentItem.querySelector(".link-icon");
        const anchor = linkFragmentItem.querySelector(".link-name a");

        anchor.href = link.url;
        anchor.textContent = link.name;
        anchor.setAttribute("aria-label", `${link.name}（在新标签页打开）`);
        if (link.icon) icon.classList.add(...link.icon.trim().split(/\s+/));

        linkFragment.append(linkFragmentItem);
        items.push({ item, name: normalize(link.name) });
      }

      grid.append(linkFragment);
      mainFragment.append(categoryFragment);
      searchIndex.push({ section, items });
    }

    navList.replaceChildren(navFragment);
    main.prepend(mainFragment);
  }

  /* ---------------------------------------------------------------------
     把吸顶导航的实际高度写入 --nav-height，供 scroll-padding 使用
     （文字缩放 / 换行导致导航高度变化时也能同步）
     --------------------------------------------------------------------- */
  function watchNavHeight() {
    const update = () => {
      const height = nav.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--nav-height", `${height}px`);
    };

    update();
    new ResizeObserver(update).observe(nav);
  }

  /* ---------------------------------------------------------------------
     滚动高亮当前分类（scrollspy）
     优先用 CSS 原生 scroll-target-group + :target-current；
     不支持的浏览器回退到 IntersectionObserver（见 Modern Web Guidance: scrollspy）
     --------------------------------------------------------------------- */
  function setupScrollSpy() {
    const navLinks = [...navList.querySelectorAll("a")];

    const setCurrentLink = (currentLink) => {
      for (const link of navLinks) {
        link.setAttribute("aria-current", link === currentLink ? "true" : "false");
      }
    };

    if (CSS.supports("scroll-target-group: auto")) {
      // 视觉高亮完全交给 CSS 的 :target-current，这里只把状态同步给读屏器
      const syncAriaCurrent = () => {
        setCurrentLink(document.querySelector("#category-nav a:target-current"));
      };

      // 初始状态：页面在顶部时第一个分类即当前分类；带 hash 的深链先按 hash 对应项标记。
      // 注意：不要在首次滚动前查询 :target-current —— 在 Chromium 中会使其不再随滚动更新。
      const initialLink =
        navLinks.find((link) => link.hash === window.location.hash) ?? navLinks[0];
      setCurrentLink(initialLink ?? null);

      // :target-current 在 scrollend 之后的下一个任务才会更新为最新值，因此延后一个宏任务再读取
      const scheduleSync = () => setTimeout(syncAriaCurrent, 0);

      if ("onscrollend" in window) {
        document.addEventListener("scrollend", scheduleSync);
      } else {
        let scrollTimer;
        document.addEventListener(
          "scroll",
          () => {
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(syncAriaCurrent, 150);
          },
          { passive: true }
        );
      }
      return;
    }

    // --- 回退实现 ---
    const applyCurrent = (id) => {
      for (const link of navLinks) {
        const isActive = id !== null && link.hash === `#${id}`;
        link.classList.toggle("target-current", isActive);
        link.setAttribute("aria-current", isActive ? "true" : "false");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) applyCurrent(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    for (const { section } of searchIndex) observer.observe(section);

    // 点击后立即响应，不必等滚动到位
    navList.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (link) applyCurrent(link.hash.slice(1));
    });

    applyCurrent(searchIndex[0]?.section.id ?? null);
  }

  /* ---------------------------------------------------------------------
     搜索过滤：切换 hidden 属性（不改内联样式），并节流播报结果数量
     --------------------------------------------------------------------- */
  function setupSearch() {
    let statusTimer;

    const applyFilter = () => {
      const term = normalize(searchInput.value.trim());
      let visibleTotal = 0;

      for (const { section, items } of searchIndex) {
        let visibleInSection = 0;

        for (const { item, name } of items) {
          const matches = term === "" || name.includes(term);
          item.hidden = !matches;
          if (matches) visibleInSection += 1;
        }

        section.hidden = visibleInSection === 0;
        visibleTotal += visibleInSection;
      }

      emptyState.hidden = visibleTotal !== 0;

      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => {
        if (term === "") {
          searchStatus.textContent = "";
        } else if (visibleTotal === 0) {
          searchStatus.textContent = "没有找到匹配的网址";
        } else {
          searchStatus.textContent = `找到 ${visibleTotal} 个匹配的网址`;
        }
      }, 350);
    };

    searchInput.addEventListener("input", applyFilter);
    // 点击 type="search" 的原生清除按钮（或按 Esc 清空）时，部分浏览器只触发 search 事件
    searchInput.addEventListener("search", applyFilter);
  }

  /* ---------------------------------------------------------------------
     “回到顶部”显隐：现代浏览器由 CSS scroll-state 容器查询完成；
     不支持的浏览器用顶部哨兵 + IntersectionObserver 切换 .is-scrolled 回退
     --------------------------------------------------------------------- */
  function setupBackToTop() {
    if (CSS.supports("container-type", "scroll-state")) return;
    if (!sentinel || !("IntersectionObserver" in window)) return;

    new IntersectionObserver(
      ([entry]) => {
        document.documentElement.classList.toggle("is-scrolled", !entry.isIntersecting);
      },
      // 正 rootMargin 把视口顶部向上扩 250px：页面滚动超过 250px 后哨兵不再相交
      { rootMargin: "250px 0px 0px 0px" }
    ).observe(sentinel);
  }

  /* ---------------------------------------------------------------------
     带 hash 的深链：内容由 JS 渲染，渲染完成后补一次定位
     --------------------------------------------------------------------- */
  function scrollToInitialHash() {
    const { hash } = window.location;
    if (!hash || hash === "#top") return;

    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    requestAnimationFrame(() => {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  /* ---------------------------------------------------------------------
     版权年份：随当前年份自动更新
     --------------------------------------------------------------------- */
  function updateCopyrightYear() {
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  renderNavigation(linkData);
  updateCopyrightYear();
  watchNavHeight();
  setupScrollSpy();
  setupSearch();
  setupBackToTop();
  scrollToInitialHash();
})();