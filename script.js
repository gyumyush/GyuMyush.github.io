function order(buttonElement) {
    const popup = document.getElementById("popup");

    // Находим родительскую карточку, по которой кликнули
    const card = buttonElement.closest('article.product-cards__item');

    // Извлекаем данные из карточки
    const imgSrc = card.querySelector('.product-cards__img').src;
    const title = card.querySelector('.product-cards__title').innerText;
    const info = card.querySelector('.product-cards__info').innerText;
    const price = card.querySelector('.product-cards__price').innerHTML;

    // Извлекаем параметры (размер, цвет)
    const parametersList = card.querySelector('.product-cards__parameters').cloneNode(true);

    // Элементы в попапе
    const popupImg = document.getElementById('popup-img');
    const popupTitle = document.getElementById('popup-title');
    const popupInfo = document.getElementById('popup-info');
    const popupParameters = document.getElementById('popup-parameters');
    const popupPrice = document.getElementById('popup-price');

    // Подставляем данные в попап
    popupImg.src = imgSrc;
    popupTitle.innerText = title;
    popupInfo.innerText = info;
    popupPrice.innerHTML = price;

    // Очищаем старые параметры и вставляем новые
    popupParameters.innerHTML = '';
    Array.from(parametersList.children).forEach(li => {
        popupParameters.appendChild(li);
    });

    // Открываем попап
    popup.classList.add('opened');
}

// Закрытие попапа
document.addEventListener('DOMContentLoaded', () => {
    const popup = document.getElementById("popup");
    const cancelBtn = document.getElementById('popup__button-cancel');
    const orderForm = document.getElementById('order-form');

    // Закрытие по кнопке cancel
    cancelBtn.addEventListener('click', () => {
        popup.classList.remove('opened');
        orderForm.reset(); // Очищаем форму при закрытии
    });

    // Закрытие по клику вне области попапа
    popup.addEventListener('click', (event) => {
        if (event.target === popup) {
            popup.classList.remove('opened');
            orderForm.reset();
        }
    });

    // Обработка отправки формы (можете добавить свою логику отправки)
    orderForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Предотвращаем перезагрузку страницы
        alert('Order submitted successfully!');
        popup.classList.remove('opened');
        orderForm.reset();
    });
});