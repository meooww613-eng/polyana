// Переменная типа Number (число) для хранения количества товаров в корзине
let cartCount = 0;

// Переменная типа Number (число) для хранения общей суммы покупок
let totalPrice = 0;

// Находим элемент счетчика на странице по его id и сохраняем в константу (тип Object)
const cartCountElement = document.getElementById('cart-count');

// Функция добавления товара в корзину
// Принимает два параметра: productName (тип String - строка) и price (тип Number - число)
function addToCart(productName, price) {
    // Увеличиваем счетчик товаров на 1
    cartCount = cartCount + 1;
    
    // Прибавляем цену товара к общей сумме
    totalPrice = totalPrice + price;

    // Обновляем текст внутри счетчика на странице
    cartCountElement.textContent = cartCount;

    // Выводим всплывающее окно с информацией (используем шаблонные строки)
    alert(`Товар "${productName}" добавлен в корзину!\nВсего товаров: ${cartCount} шт.\nОбщая сумма: ${totalPrice} ₽`);
}

// Работа с формой скидки (Экран 6)
const promoForm = document.getElementById('promo-form');
const formMessage = document.getElementById('form-message');

// Вешаем слушатель события 'submit' (отправка формы)
promoForm.addEventListener('submit', function(event) {
    // Отменяем стандартную перезагрузку страницы при отправке формы
    event.preventDefault();

    // Получаем значения из полей ввода (тип String - строка)
    const userName = document.getElementById('user-name').value;
    const userPhone = document.getElementById('user-phone').value;

    // Логическое условие (тип Boolean): проверяем, что поля не пустые
    const isValid = userName.length > 0 && userPhone.length > 0;

    if (isValid) {
        formMessage.textContent = `Спасибо, ${userName}! Промокод POLYANA15 отправлен на номер ${userPhone}.`;
        promoForm.reset(); // Очищаем поля формы
    }
});
