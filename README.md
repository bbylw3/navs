# WebNav Hub (中英双语)

---

## English

WebNav Hub is a sleek, modern, and highly customizable personal navigation dashboard. It's designed to be a central hub for all your favorite websites, neatly organized into categories. Built with pure HTML, CSS, and JavaScript, it's lightweight, fast, and easy to modify.

### Features

*   **Dynamic Content**: Links and categories are loaded dynamically from a simple JavaScript data file (`js/data.js`).
*   **Modern & Responsive UI**: A clean, dark-themed interface that looks great on desktops, tablets, and mobile devices.
*   **Live Search**: Instantly find any link with the real-time search functionality.
*   **Smooth Animations**: Subtle animations and transitions for a better user experience.
*   **Back to Top Button**: Easily navigate back to the top of the page.
*   **Easy Customization**: No need to touch the HTML. Simply edit the `js/data.js` file to add or manage your links.
*   **Font Awesome Icons**: Utilizes Font Awesome for a wide range of high-quality icons.

### Technologies Used

*   **HTML5**
*   **CSS3** (with CSS Variables for easy theming)
*   **Vanilla JavaScript** (No frameworks or libraries needed)
*   **Google Fonts** (Inter)
*   **Font Awesome**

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
*   **现代化响应式界面**：干净的暗色主题界面，在桌面、平板和移动设备上均有出色表现。
*   **实时搜索**：通过实时搜索功能，即时找到任何链接。
*   **平滑动画**：精妙的动画和过渡效果，提供更佳的用户体验。
*   **返回顶部按钮**：轻松返回页面顶部。
*   **易于定制**：无需修改 HTML。只需编辑 `js/data.js` 文件即可添加或管理您的链接。
*   **Font Awesome 图标**：使用 Font Awesome 提供丰富的高质量图标。

### 使用的技术

*   **HTML5**
*   **CSS3** (使用 CSS 变量，方便主题定制)
*   **原生 JavaScript** (无需任何框架或库)
*   **Google Fonts** (Inter 字体)
*   **Font Awesome**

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