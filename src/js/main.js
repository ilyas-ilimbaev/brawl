// Функция для добавления события
function addEvent(selector, event, handler) {
  const element = document.querySelector(selector);
  if (element) {
    element.addEventListener(event, handler);
  }
  return element;
}

// Функция для открытия/закрытия меню
function toggleClass(element, className, action) {
  if (element) {
    element.classList[action ? "add" : "remove"](className);
  }
}

// Функция инициализации свайпера
function initSwiper(selector, config) {
  const element = document.querySelector(selector);
  if (element) {
    return new Swiper(selector, config);
  }
  return null;
}

// Основные элементы
const menuOpen = document.querySelector(".header__burger");
const sideMenu = document.querySelector(".sidemenu");
const body = document.body;

// Функция закрытия меню
function closeSideMenu() {
  toggleClass(sideMenu, "active", false);
  toggleClass(body, "noscroll", false);
  document.removeEventListener("click", handleOutsideClick);
}

// Закрытие меню при клике вне его
function handleOutsideClick(event) {
  if (!sideMenu.contains(event.target) && !menuOpen.contains(event.target)) {
    closeSideMenu();
  }
}

// Открытие меню
if (menuOpen) {
  menuOpen.addEventListener("click", () => {
    toggleClass(sideMenu, "active", true);
    toggleClass(body, "noscroll", true);
    document.addEventListener("click", handleOutsideClick);
  });
}

// Закрытие меню по кнопке
addEvent(".sidemenu__close", "click", closeSideMenu);
//popup
document.addEventListener('DOMContentLoaded', () => {
  // Находим общие элементы
  const popup = document.querySelector(".popup");
  const popupOverlay = document.querySelector(".popup__overlay");

  // Делегируем обработку событий на контейнер, содержащий кнопки
  document.body.addEventListener('click', (e) => {
      const target = e.target;

      // Проверяем, относится ли элемент к кнопкам, открывающим popup
      if (target.matches(".cart-form__btn.btn-buy") || target.matches(".balance-amount.profile__rounded-item")) {
          e.preventDefault();
          popup.classList.add("active");
      }

      // Закрываем popup, если клик был по overlay
      if (target === popupOverlay) {
          popup.classList.remove("active");
      }

      // Закрываем popup, если клик был по кнопке закрытия
      if (target.matches(".popup__close")) {
          popup.classList.remove("active");
      }
  });
});
//faq
const faqHeaders = document.querySelectorAll('.faq-item-header');

faqHeaders.forEach(header => {
    header.addEventListener('click', function() {
    const desc = this.nextElementSibling;

    if (desc.style.maxHeight) {
        desc.style.maxHeight = null;
        this.classList.remove('open');
    } else {
        desc.style.maxHeight = desc.scrollHeight + 'px';
        this.classList.add('open');
    }
    });
});
// Конфигурация свайперов
const newGamesConfig = {
  direction: "horizontal",
  spaceBetween: 25,
  watchOverflow: false,
  slidesPerView: "auto",
  scrollbar: {
    el: ".new-games__cards .swiper-scrollbar",
    hide: false,
  },
  navigation: {
    nextEl: ".control-btn.btn-next",
    prevEl: ".control-btn.btn-prev",
  },
  breakpoints: {
    1200: {
      spaceBetween: 25,
    },
    768: {
      spaceBetween: 20,
    },
    320: {
      spaceBetween: 12,
    },
  },
};

const sliderGamesConfig = {
  direction: "horizontal",
  slidesPerView: 1,
  spaceBetween: 10,
  keyboard: true,
  watchOverflow: false,
  pagination: {
    el: ".swiper-pagination",
  },
};
const trnsSwiper = {
  direction: "vertical",
  slidesPerView: "auto",
  spaceBetween: 20,
  keyboard: true,
  watchOverflow: false,
  freeMode: true,
  mousewheel: true,
  scrollbar: {
    el: ".profile__transaction .swiper .swiper-scrollbar",
    hide: false,
  },
};
const referalsSwiper = {
  direction: "vertical",
  slidesPerView: "auto",
  spaceBetween: 20,
  keyboard: true,
  watchOverflow: false,
  freeMode: true,
  mousewheel: true,
  scrollbar: {
    el: ".referals-swiper.swiper .swiper-scrollbar",
    hide: false,
  },
};
const FaqSwiper = {
  direction: 'vertical',
  slidesPerView: 'auto',
  spaceBetween: 20,
  freeMode: true,
  scrollbar: {
      el: '.faq .swiper-scrollbar',
  },
  mousewheel: true,
};
const ChatSwiper = {
  direction: 'vertical',
  slidesPerView: 'auto',
  spaceBetween: 20,
  freeMode: true,
  scrollbar: {
      el: '.chat .swiper-scrollbar',
  },
  mousewheel: true,
};
// Инициализация свайперов
initSwiper(".new-games__cards .swiper", newGamesConfig);
initSwiper(".slider-games .swiper", sliderGamesConfig);
if(document.querySelector(".profile__transaction .swiper")){
  initSwiper(".profile__transaction .swiper", trnsSwiper);
}
if(document.querySelector(".referals-swiper.swiper")){
  initSwiper(".referals-swiper.swiper", referalsSwiper);
}
if(document.querySelector(".faq .swiper.mySwiper")){
  initSwiper(".faq .swiper.mySwiper", FaqSwiper);
}
if(document.querySelector(".chat .swiper.mySwiper")){
  initSwiper(".chat .swiper.mySwiper", ChatSwiper);
}
// Fancybox
if (typeof Fancybox !== "undefined") {
  Fancybox.bind("[data-fancybox]", {
    // Ваши опции
  });
}
