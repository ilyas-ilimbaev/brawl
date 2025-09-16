// Получаем элементы контента и кастомного скроллбара
const content = document.querySelector('.custom-content');
const scrollbarThumb = document.querySelector('.custom-scrollbar-thumb');

// Обновляем позицию ползунка в зависимости от прокрутки контента
function updateScrollbarThumb() {
    const contentScrollHeight = content.scrollHeight; // Высота всего контента
    const contentClientHeight = content.clientHeight; // Высота видимой области
    const scrollbarThumbHeight = (contentClientHeight / contentScrollHeight) * contentClientHeight; // Высота ползунка
    scrollbarThumb.style.height = `${scrollbarThumbHeight}px`;

    const scrollRatio = content.scrollTop / (contentScrollHeight - contentClientHeight); // Соотношение прокрутки
    const thumbPosition = scrollRatio * (contentClientHeight - scrollbarThumbHeight); // Позиция ползунка
    scrollbarThumb.style.top = `${thumbPosition}px`;
}

// Обновляем ползунок при прокрутке контента
content.addEventListener('scroll', updateScrollbarThumb);

// Перетаскивание ползунка
scrollbarThumb.addEventListener('mousedown', function (e) {
    const thumbStartY = e.clientY;
    const thumbInitialTop = scrollbarThumb.offsetTop;

    function onMouseMove(e) {
        const deltaY = e.clientY - thumbStartY;
        const newTop = thumbInitialTop + deltaY;
        const maxTop = content.clientHeight - scrollbarThumb.offsetHeight;

        if (newTop >= 0 && newTop <= maxTop) {
            scrollbarThumb.style.top = `${newTop}px`;

            const scrollRatio = newTop / maxTop;
            content.scrollTop = scrollRatio * (content.scrollHeight - content.clientHeight);
        }
    }

    function onMouseUp() {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
});

// Инициализируем позицию ползунка при загрузке
updateScrollbarThumb();
