const counter = document.getElementById('counter');
const plusBtn = document.getElementById('plus');
const minusBtn = document.getElementById('minus');
const message = document.getElementById('message');

let count = 0;

function updateCounter() {
    counter.textContent = count;

    // Меняем фон в зависимости от значения
    if (count > 0) {
        counter.style.backgroundColor = 'yellow';
    } else if (count < 0) {
        counter.style.backgroundColor = 'green';
    } else {
        counter.style.backgroundColor = 'red';
    }

    // Ограничиваем кнопки
    plusBtn.disabled = count >= 10;
    minusBtn.disabled = count <= -10;

    // Сообщение о экстремальном значении
    if (count === 10 || count === -10) {
        message.textContent = 'Вы достигли экстремального значения';
    } else {
        message.textContent = '';
    }
}

// Слушатели событий
plusBtn.addEventListener('click', () => {
    count++;
    updateCounter();
});

minusBtn.addEventListener('click', () => {
    count--;
    updateCounter();
});

// Инициализация
updateCounter();