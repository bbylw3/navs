# WebNav Hub (中英双语)

---

## English

WebNav Hub is a sleek, modern, and highly customizable personal navigation dashboard. It's designed to be a central hub for all your favorite websites, neatly organized into categories. Built with pure HTML, CSS, and JavaScript, it's lightweight, fast, and easy to modify.

### Features

*   **Dynamic Content**: Links and categories are loaded dynamically from a simple JavaScript data file (`js/data.js`).
*   **Modern & Responsive UI**: A clean, dark-themed interface that looks great on desktops, tablets, and mobile devices, with a card grid driven by CSS container queries.
*   **Live Search**: Instantly find any link with real-time filtering, plus a screen-reader announcement of the result count.
*   **Smooth Animations**: Subtle transitions built with `@starting-style` and modern CSS — automatically disabled when the user prefers reduced motion.
*   **Scrollspy Navigation**: The sticky category bar highlights the section you are currently reading (native `scroll-target-group` + `:target-current`, with an `IntersectionObserver` fallback).
*   **Back to Top Button**: Appears automatically after scrolling and returns you to the top.
*   **Accessible**: Skip link, semantic landmarks (`<search>`, labeled `<nav>`), visible keyboard focus rings, `aria-current`, decorative icons hidden from assistive tech, and WCAG AA color contrast by default.
*   **Easy Customization**: No need to touch the HTML. Simply edit the `js/data.js` file to add or manage your links.
*   **Font Awesome Icons**: Utilizes Font Awesome for a wide range of high-quality icons, verified with Subresource Integrity (SRI).

### Technologies Used

*   **HTML5** (semantic landmarks, `<template>`, `<search>`, `hidden`)
*   **Modern CSS** (`@layer`, CSS nesting, container queries & container query units, scroll-state queries, `@starting-style`, `:has()`, `:target-current`, `text-wrap`)
*   **Vanilla JavaScript** (No frameworks or libraries needed — `<template>` cloning, `DocumentFragment`, `ResizeObserver`, `IntersectionObserver`, native `scrollend`)
*   **Google Fonts** (Inter)
*   **Font Awesome** (pinned version + SRI)
*   **Web App Manifest + SVG favicon**
*   **Modern Web Guidance** — guidelines and skills used to audit and modernize this codebase

### Built with Modern Web Guidance

This project has been modernized following [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) — Google Chrome team's collection of guidelines and skills for building modern, reliable, accessible web experiences. The optimization was carried out with its `modern-web-guidance` skill (legacy scan → guide lookup → modernization → rescan):

*   **Baseline-first**: every modern API used here is Baseline Widely Available, or paired with a feature-detected fallback (e.g. `scroll-target-group` / `:target-current` → `IntersectionObserver`; `scroll-state` container queries → top sentinel + `IntersectionObserver`).
*   **Security**: version-pinned third-party subresources verified with Subresource Integrity (SRI), `crossorigin` and `referrerpolicy`.
*   **Accessibility**: semantic landmarks (`<search>`, labeled `<nav>`), skip link, visible focus rings, `role="status"` result announcements, `aria-current`, reduced-motion support and `forced-colors` fallbacks.
*   **Performance & UX**: `<template>` cloning with `DocumentFragment`, `ResizeObserver` for sticky-header-aware scroll padding, `@starting-style` entry transitions, container queries, `text-wrap`, themable scrollbars.
*   **Verification**: `npx -y modern-web-guidance@latest legacy-scan . --json` reports **0 findings**.

You can re-run the audit at any time:

```bash
npx -y modern-web-guidance@latest legacy-scan . --json
```

### Project Structure

```
/
├── index.html          # The main HTML file (skeleton)
├── css/
│   └── style.css       # All styles for the application
├── js/
│   ├── data.js         # All link and category data
│   └── main.js         # Core application logic
├── assets/
│   ├── favicon.svg
│   └── manifest.json
├── LICENSE             # Project License
└── README.md           # This file
```

### How to Use

Simply clone or download the repository and open the `index.html` file in your web browser.

### How to Customize

Customizing your navigation hub is simple:

1.  Open the `js/data.js` file.
2.  To add a new link, find the desired category (e.g., `social`) and add a new object to its `links` array:

    ```javascript
    {
      url: "https://www.new-website.com", // The URL of the website
      icon: "fa-solid fa-star",          // The Font Awesome icon class
      name: "New Website"                // The name to display on the card
    }
    ```

3.  To add a new category, add a new entry to the `linkData` object:

    ```javascript
    "new-category": {
      title: "New Category Title",
      links: [
        // Add your links here
      ]
    },
    ```

4.  Save the file, and the changes will be reflected automatically when you reload `index.html`.

---

## 中文

WebNav Hub 是一个设计简洁、现代化且高度可定制的个人导航仪表盘。它旨在成为您所有喜爱网站的中心枢纽，并按类别整齐排列。该项目使用纯 HTML、CSS 和 JavaScript 构建，轻量、快速且易于修改。

### 功能特性

*   **动态内容**：所有链接和分类都从一个简单的 JavaScript 数据文件 (`js/data.js`) 中动态加载。
*   **现代化响应式界面**：干净的暗色主题界面，在桌面、平板和移动设备上均有出色表现；卡片网格由 CSS 容器查询驱动。
*   **实时搜索**：通过实时过滤即时找到任何链接，并向读屏器播报匹配结果数量。
*   **平滑动画**：使用 `@starting-style` 与现代 CSS 实现细腻过渡；当用户开启“减少动态效果”时自动停用。
*   **滚动导航高亮**：吸顶分类栏会高亮当前阅读的分区（原生 `scroll-target-group` + `:target-current`，不支持时回退到 `IntersectionObserver`）。
*   **返回顶部按钮**：向下滚动后自动出现，点击即可平滑回到顶部。
*   **无障碍友好**：跳转链接、语义化地标（`<search>`、带标签的 `<nav>`）、清晰的键盘焦点环、`aria-current`、装饰性图标对辅助技术隐藏；默认配色满足 WCAG AA 对比度。
*   **易于定制**：无需修改 HTML。只需编辑 `js/data.js` 文件即可添加或管理您的链接。
*   **Font Awesome 图标**：使用 Font Awesome 提供丰富的高质量图标，并通过子资源完整性校验（SRI）保证未被篡改。

### 使用的技术

*   **HTML5**（语义化地标、`<template>`、`<search>`、`hidden`）
*   **现代 CSS**（`@layer`、原生嵌套、容器查询与容器查询单位、scroll-state 查询、`@starting-style`、`:has()`、`:target-current`、`text-wrap`）
*   **原生 JavaScript**（无需任何框架或库 —— `<template>` 克隆、`DocumentFragment`、`ResizeObserver`、`IntersectionObserver`、原生 `scrollend`）
*   **Google Fonts**（Inter 字体）
*   **Font Awesome**（固定版本 + SRI）
*   **Web App Manifest + SVG favicon**
*   **Modern Web Guidance** —— 用于审计与现代化本项目的指南和 skills

### 基于 Modern Web Guidance 构建

本项目遵循 [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance)（Google Chrome 团队推出的现代 Web 开发指南与 skills）完成现代化改造，并使用其 `modern-web-guidance` skill 走完「legacy-scan 扫描 → 指南检索 → 现代化改造 → 复扫」流程：

*   **Baseline 优先**：所用现代 API 均为 Baseline 广泛可用特性，或配有特性检测回退（例如 `scroll-target-group` / `:target-current` → `IntersectionObserver`；`scroll-state` 容器查询 → 顶部哨兵 + `IntersectionObserver`）。
*   **安全**：固定版本的第三方子资源均通过子资源完整性（SRI）、`crossorigin` 与 `referrerpolicy` 校验。
*   **无障碍**：语义化地标（`<search>`、带标签的 `<nav>`）、跳转链接、清晰的焦点环、`role="status"` 结果播报、`aria-current`、减少动效与 `forced-colors` 强制颜色模式适配。
*   **性能与体验**：`<template>` + `DocumentFragment` 渲染、`ResizeObserver` 同步吸顶导航高度、`@starting-style` 入场过渡、容器查询、`text-wrap`、可主题化的滚动条。
*   **校验结果**：`npx -y modern-web-guidance@latest legacy-scan . --json` 扫描为 **0 条发现**。

随时可以重新运行审计：

```bash
npx -y modern-web-guidance@latest legacy-scan . --json
```

### 项目结构

```
/
├── index.html          # 主 HTML 文件 (骨架)
├── css/
│   └── style.css       # 应用的所有样式
├── js/
│   ├── data.js         # 所有链接和分类数据
│   └── main.js         # 核心应用逻辑
├── assets/
│   ├── favicon.svg
│   └── manifest.json
├── LICENSE             # 项目许可证
└── README.md           # 本文件
```

### 如何使用

只需克隆或下载此仓库，然后在您的网页浏览器中打开 `index.html` 文件即可。

### 如何定制

定制您的导航中心非常简单：

1.  打开 `js/data.js` 文件。
2.  要添加一个新链接，请找到所需类别 (例如 `social`)，并在其 `links` 数组中添加一个新对象：

    ```javascript
    {
      url: "https://www.new-website.com", // 网站的 URL
      icon: "fa-solid fa-star",          // Font Awesome 图标类名
      name: "New Website"                // 显示在卡片上的名称
    }
    ```

3.  要添加一个新分类，请在 `linkData` 对象中添加一个新条目：

    ```javascript
    "new-category": {
      title: "新分类标题",
      links: [
        // 在这里添加您的链接
      ]
    },
    ```

4.  保存文件，当您重新加载 `index.html` 时，更改将自动生效。

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.