document.addEventListener("DOMContentLoaded", () => {
  const allMenus = document.querySelectorAll(".features-menu, .company-menu");
  const header = document.getElementById("header");

  const resetMenus = (excludeMenu = null) => {
    allMenus.forEach((menu) => {
      if (menu !== excludeMenu) {
        menu.classList.add("hidden");

        const dropdownParent = menu.closest("[data-menu]");
        const arrowIcon = dropdownParent?.querySelector(".arrow-icon");

        if (arrowIcon) {
          arrowIcon.classList.remove("flipped");
        }
      }
    });
  };

  header.addEventListener("click", (event) => {
    const target = event.target;
    const isMenuItemOrIcon = target.closest(".menu-item, .arrow-icon");

    if (!isMenuItemOrIcon) return;

    const parentDropdown = isMenuItemOrIcon.closest("[data-menu]");

    if (!parentDropdown) return;

    const currentMenu = document.querySelector(`.${parentDropdown.dataset.menu}`);
    const arrowIcon = parentDropdown.querySelector(".arrow-icon");

    if (!currentMenu || !arrowIcon) return;

    resetMenus(currentMenu);

    const isMenuHidden = currentMenu.classList.toggle("hidden");
    arrowIcon.classList.toggle("flipped", !isMenuHidden);

    event.stopPropagation();
  });

  allMenus.forEach((menu) => {
    menu.addEventListener("click", (event) => event.stopPropagation());
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    const isInsideMenu = Array.from(allMenus).some((menu) =>
      menu.contains(target)
    );

    if (!isInsideMenu) {
      resetMenus();
    }
  });

  const heroImgSelect = () => {
    const heroImg = document.getElementById("hero-image");

    if (!heroImg) return;

    if (window.innerWidth <= 1100) {
      heroImg.src = "/images/image-hero-mobile.png";
    } else {
      heroImg.src = "/images/image-hero-desktop.png";
    }
  };

  heroImgSelect();
  window.addEventListener("resize", heroImgSelect);

  const menu = document.getElementById("menu-container");
  const mmmBurger = document.querySelector(".hamburger-icon");
  const closeIcon = document.querySelector(".close-button");
  const overlay = document.querySelector(".overlay");

  const clearMenuOpenStyles = () => {
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    document.body.classList.add("menu-open");

    menu.classList.remove("hidden");
    closeIcon.classList.remove("hidden");
    overlay.classList.remove("hidden");
  };

  const closeMenu = () => {
    clearMenuOpenStyles();

    menu.classList.add("hidden");
    closeIcon.classList.add("hidden");
    overlay.classList.add("hidden");
    resetMenus();
  };

  const changeNav = () => {
    clearMenuOpenStyles();

    if (window.innerWidth > 900) {
      menu.classList.remove("hidden");
      mmmBurger.classList.add("hidden");
      closeIcon.classList.add("hidden");
      overlay.classList.add("hidden");
    } else {
      menu.classList.add("hidden");
      mmmBurger.classList.remove("hidden");
      closeIcon.classList.add("hidden");
      overlay.classList.add("hidden");
    }

    resetMenus();
  };

  mmmBurger.addEventListener("click", openMenu);
  closeIcon.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  changeNav();
  window.addEventListener("resize", changeNav);
});