import HeaderFixed from "./header.js";
import BurgerMenu from "./burger.js";
import "./hero-slider.js";
import "./product-search.js";
import "./header-interactions.js";

const newsletterEmail = document.querySelector("#newsletter-email");
const newsletterForm = document.querySelector(".newsletter__form");
const newsletterEmailStorageKey = "newsletter-email";

if (newsletterEmail) {
  try {
    newsletterEmail.value = localStorage.getItem(newsletterEmailStorageKey) ?? "";

    newsletterEmail.addEventListener("input", () => {
      localStorage.setItem(newsletterEmailStorageKey, newsletterEmail.value);
    });
  } catch (error) {
    console.warn("Не удалось сохранить email для рассылки.", error);
  }
}

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}

try {
  const headerFixed = new HeaderFixed({
    HEADER: "header",
    HEADER_FIXED: "header--fixed",
  });

  new BurgerMenu(
    {
      BURGER: "burger",
      BURGER_OPEN: "burger--open",
      HEADER_MENU: "header__menu",
      HEADER_MENU_OPEN: "header__menu--open",
      lABEL: {
        OPEN: "Открыть меню",
        CLOSE: "Закрыть меню",
      },
      PAGE_BODY: "page__body",
      PAGE_BODY_NO_SCROLL: "page__body--no-scroll",
      MENU_LINK: "menu__link",
      BREAKPOINT: 820,
      MAIN: "main",
    },
    headerFixed
  );
} catch (error) {
  console.error(error);
}
