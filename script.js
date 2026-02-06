/* ============================================
   ФАЙЛ JAVASCRIPT
   Тут знаходиться код для інтерактивності сайту
   ============================================ */

// Функція для переключення між сторінками
function showPage(pageId) {
    // Знаходимо всі сторінки на сайті
    const pages = document.querySelectorAll('.page');
    
    // Знаходимо всі кнопки навігації
    const buttons = document.querySelectorAll('.nav-btn');
    
    // Проходимо по всіх сторінках і ховаємо їх
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Прибираємо клас 'active' з усіх кнопок
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Показуємо обрану сторінку (додаємо клас 'active')
    document.getElementById(pageId).classList.add('active');
    
    // Робимо активною кнопку, на яку натиснули
    event.target.classList.add('active');
}

// Код, який виконується після завантаження сторінки
window.addEventListener('load', function() {
    // Виводимо привітання в консоль браузера
    console.log('🎉 Вітаємо! Ви відкрили консоль розробника!');
    console.log('💡 Це перший крок до розуміння як працюють веб-сайти!');
    console.log('🍊 Насолоджуйтесь оранжевим дизайном!');
    
    // Повідомлення про успішне завантаження
    console.log('✅ Сайт завантажено успішно!');
});

/* ============================================
   ДОДАТКОВІ МОЖЛИВОСТІ (можна додати пізніше)
   ============================================ */

// Приклад: функція для відображення поточного часу
function showCurrentTime() {
    const now = new Date();
    const time = now.toLocaleTimeString('uk-UA');
    console.log('Поточний час: ' + time);
}

// Можете викликати цю функцію в консолі браузера: showCurrentTime()
