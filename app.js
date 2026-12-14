(function () {
  const menu = document.getElementById("menu");
  const sidebar = document.getElementById("sidebar");
  const search = document.getElementById("search");
  const sections = Array.from(document.querySelectorAll(".doc-section"));
  const links = Array.from(sidebar.querySelectorAll('a[href^="#"]'));

  if (menu && sidebar) {
    menu.addEventListener("click", function () {
      const open = sidebar.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
    });
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        sidebar.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", function (event) {
      if (!sidebar.contains(event.target) && !menu.contains(event.target)) {
        sidebar.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (search) {
    search.addEventListener("input", function () {
      const query = search.value.trim().toLowerCase();
      sections.forEach(function (section) {
        const matches = !query || section.textContent.toLowerCase().includes(query);
        section.classList.toggle("hidden", !matches);
      });
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          links.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
