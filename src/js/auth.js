
document.querySelectorAll('.auth__form-item').forEach(item => {
    const input = item.querySelector('.auth__form-field');
    const warn = document.querySelector('.auth__form-item.warn'); // Исправленный выбор блока warn
    const inputTel = document.querySelector('#tel'); // Выбираем поле телефона глобально

    // Добавление класса active при фокусе
    input.addEventListener('focus', () => {
        item.classList.add('active');
    });

    // Если inputTel существует (проверка)
    if (inputTel) {
        inputTel.addEventListener('focus', () => {
            if (warn) {
                warn.classList.add('active'); // Добавляем класс active к блоку warn

                // Через 5 секунд удаляем класс active
                setTimeout(() => {
                    warn.classList.remove('active');
                }, 5000); // 5000 миллисекунд = 5 секунд
            }
        });
    }

    // Удаление класса active при потере фокуса, если инпут пуст
    input.addEventListener('blur', () => {
        if (!input.value.trim()) {
            item.classList.remove('active');
        }
    });

    // Проверка на ввод данных — класс active остается, если есть текст
    input.addEventListener('input', () => {
        if (input.value.trim()) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
});
