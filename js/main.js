
document.addEventListener("DOMContentLoaded", function () {
  const navUl = document.querySelector("nav ul");
  const main = document.querySelector("main");
  const searchInput = document.getElementById("search-input");
  const backToTopButton = document.getElementById("back-to-top");

  for (const categoryId in linkData) {
    const category = linkData[categoryId];
    // Populate nav
    const navLi = document.createElement("li");
    const navA = document.createElement("a");
    navA.href = `#${categoryId}`;
    navA.textContent = category.title;
    navLi.appendChild(navA);
    navUl.appendChild(navLi);

    // Populate main content
    const categoryTitle = document.createElement("h2");
    categoryTitle.className = "category-title";
    categoryTitle.id = categoryId;
    categoryTitle.textContent = category.title;
    main.appendChild(categoryTitle);

    const linkGrid = document.createElement("section");
    linkGrid.className = "link-grid";
    main.appendChild(linkGrid);

    category.links.forEach((link) => {
      const linkCard = document.createElement("div");
      linkCard.className = "link-card";

      const a = document.createElement("a");
      a.href = link.url;
      a.target = "_blank";
      linkCard.appendChild(a);

      const i = document.createElement("i");
      i.className = link.icon;
      linkCard.appendChild(i);

      const h3 = document.createElement("h3");
      h3.textContent = link.name;
      linkCard.appendChild(h3);

      linkGrid.appendChild(linkCard);
    });
  }

  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      navLinks.forEach((l) => l.classList.remove("active"));
      this.classList.add("active");
      var targetId = this.getAttribute("href").split("#")[1];
      var targetElement = document.getElementById(targetId);
      if (targetElement) {
        var newUrl =
          window.location.protocol +
          "//" +
          window.location.host +
          window.location.pathname +
          "#" +
          targetId;
        window.history.pushState({ path: newUrl }, "", newUrl);
        targetElement.scrollIntoView();
      }
    });
  });

  function handleHashChange() {
    var hash = window.location.hash;
    if (hash) {
      var activeLink = document.querySelector('nav a[href="' + hash + '"]');
      if (activeLink) {
        navLinks.forEach((l) => l.classList.remove("active"));
        activeLink.classList.add("active");
      }
    } else {
      if (navLinks.length > 0) {
        navLinks[0].classList.add("active");
      }
    }
  }

  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase();
    const categories = document.querySelectorAll(".category-title");

    categories.forEach((category) => {
      const linkGrid = category.nextElementSibling;
      const links = linkGrid.querySelectorAll(".link-card");
      let hasVisibleLinks = false;

      links.forEach((link) => {
        const linkName = link.querySelector("h3").textContent.toLowerCase();
        if (linkName.includes(searchTerm)) {
          link.style.display = "flex";
          hasVisibleLinks = true;
        } else {
          link.style.display = "none";
        }
      });

      if (hasVisibleLinks) {
        category.style.display = "block";
        linkGrid.style.display = "grid";
      } else {
        category.style.display = "none";
        linkGrid.style.display = "none";
      }
    });
  });

  // Back to Top Button Logic
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });

  backToTopButton.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("hashchange", handleHashChange);
  handleHashChange();
});
