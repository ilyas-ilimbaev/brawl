// Функция инициализации свайпера
function initSwiper(selector, config) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element) => {
        const parent = element.closest('.sliderWrapp'); // Находим родительский контейнер
        if (parent) {
            const scrollbar = parent.querySelector('.swiper-scrollbar');

            // Копируем конфигурацию, чтобы не изменять исходный объект
            let updatedConfig = { ...config };

            // Если это .sliderWrapp.tableWrapp, убираем spaceBetween
            if (parent.classList.contains('tableWrappList')) {
                updatedConfig = {
                    ...updatedConfig,
                    spaceBetween: 0, // Убираем отступы между слайдами
                };
            }

            // Привязываем скроллбар, если он есть
            if (scrollbar) {
                updatedConfig = {
                    ...updatedConfig,
                    scrollbar: {
                        ...updatedConfig.scrollbar,
                        el: scrollbar, // Привязываем скроллбар внутри родительского контейнера
                    },
                };
            }

            // Инициализируем Swiper для текущего элемента
            new Swiper(element, updatedConfig);
        }
    });
}

// Конфигурация для Swiper
const admpnlSwiper = {
    direction: 'vertical',
    slidesPerView: 'auto',
    spaceBetween: 20, // Общий отступ между слайдами
    freeMode: true,
    nested: true,
    scrollbar: {
        draggable: true, // Обеспечиваем возможность перетаскивания
    },
    mousewheel: true,
};

// Инициализация Swiper для всех блоков admpnl__list
initSwiper(".admpnl .sliderWrapp .swiper.mySwiper", admpnlSwiper);

// Инициализация Swiper для модальных окон, если требуется
initSwiper(".modal .swiper.mySwiper", admpnlSwiper);
