// 1. ELEMENTY DOM
const cartEmpty = document.querySelector('.cart-empty');
const cartProducts = document.querySelector('.cart-products');
const productsList = document.querySelector('.products-list');
const btnAdd = document.querySelector('.btn-add');
const btnClear = document.querySelector('.btn-clear');
const btnBuy = document.querySelector('.btn-buy');
const btnOrder = document.querySelector('.btn-order');

// 2. ASORTYMENT SKLEPU (Baza do losowania)
const shopProducts = [
  '🧢 Czapka JS', 
  '🧥 Stylowa bluza z kapturem', 
  '🎒 Plecak kodera', 
  '📓 Notatnik na świetne pomysły'
];

// 3. INICJALIZACJA DANYCH (LocalStorage)
let savedData = localStorage.getItem('myCart');
let cart;

if (savedData !== null) {
  cart = JSON.parse(savedData);
} else {
  // Startowe produkty po polsku, jeśli pamięć jest pusta
  cart = ['🧦 Skarpety firmowe JS', '👕 Koszulka "I ❤️ Code"'];
}

// 4. FUNKCJA AKTUALIZACJI INTERFEJSU
function checkCart() {
  if (cart.length === 0) {
    cartEmpty.classList.remove('hidden');
    cartProducts.classList.add('hidden');
  } else {
    cartEmpty.classList.add('hidden');
    cartProducts.classList.remove('hidden');
    
    // Czyszczenie listy przed renderowaniem
    productsList.innerHTML = '';
    
    // Budowanie listy produktów
    cart.forEach(function(item) {
      productsList.innerHTML += '<li>' + item + '</li>';
    });
  }
}

// Funkcja pomocnicza do dodawania losowego produktu
function addRandomProduct() {
  const randomIndex = Math.floor(Math.random() * shopProducts.length);
  const randomProduct = shopProducts[randomIndex];
  
  cart.push(randomProduct);
  localStorage.setItem('myCart', JSON.stringify(cart));
  checkCart();
}

// 5. OBSŁUGA ZDARZEŃ (LISTENERS)

// Pierwsze uruchomienie przy starcie strony
checkCart();

// Kliknięcie "Dodaj losowy produkt"
btnAdd.addEventListener('click', addRandomProduct);

// Kliknięcie "Zacznij zakupy" na ekranie pustego koszyka
btnBuy.addEventListener('click', addRandomProduct);

// Kliknięcie "Wyczyść koszyk"
btnClear.addEventListener('click', function() {
  cart = [];
  localStorage.setItem('myCart', JSON.stringify(cart));
  checkCart();
});

// Kliknięcie "Złóż zamówienie" (Symulacja)
btnOrder.addEventListener('click', function() {
  alert('Dziękujemy za złożenie zamówienia! 🎉');
  cart = [];
  localStorage.setItem('myCart', JSON.stringify(cart));
  checkCart();
});