// Elementlarni HTML dan qidirib olish
const plusBtn = document.getElementById('plus-btn');
const minusBtn = document.getElementById('minus-btn');
const qtyVal = document.getElementById('qty-val');
const addToCartBtn = document.getElementById('add-to-cart');
const mainImg = document.getElementById('main-prod-img');
const thumbnails = document.querySelectorAll('.thumb');

// Savatcha komponentlari
const cartIconBtn = document.getElementById('cart-icon-btn');
const cartDropdown = document.getElementById('cart-dropdown');
const cartBody = document.getElementById('cart-body');
const cartBadge = document.getElementById('cart-badge');

let selectedQuantity = 0; // Sahifada tanlanayotgan son
let totalInCart = 0;      // Savatchaga qo'shilgan jami son
const pricePerUnit = 125.00;

// 1. Sonni oshirish (+)
plusBtn.addEventListener('click', () => {
    selectedQuantity++;
    qtyVal.textContent = selectedQuantity;
});

// 2. Sonni kamaytirish (-)
minusBtn.addEventListener('click', () => {
    if (selectedQuantity > 0) {
        selectedQuantity--;
        qtyVal.textContent = selectedQuantity;
    }
});

// 3. Savatchani ochish va yopish
cartIconBtn.addEventListener('click', () => {
    cartDropdown.classList.toggle('show');
});

// 4. "Add to cart" bosilganda savatchaga yuborish
addToCartBtn.addEventListener('click', () => {
    if (selectedQuantity > 0) {
        totalInCart += selectedQuantity;
        renderCart();
        
        // Qo'shilgandan keyin hisoblagichni qayta 0 ga tushiramiz
        selectedQuantity = 0;
        qtyVal.textContent = selectedQuantity;
        
        // Savatchani avtomatik ochib ko'rsatish
        cartDropdown.classList.add('show');
    } else {
        alert('Iltimos, avval krossovka sonini kiriting!');
    }
});

// 5. Savatcha ichini chizish (Rasmga mos hisob-kitob va Checkout tugmasi)
function renderCart() {
    if (totalInCart > 0) {
        // Savatcha belgisini (badge) ko'rsatish
        cartBadge.textContent = totalInCart;
        cartBadge.style.display = 'block';
        
        // Umumiy narxni hisoblash ($125.00 x soni)
        const finalPrice = (pricePerUnit * totalInCart).toFixed(2);
        
        // Dizayndagidek HTML kontent yaratish
        cartBody.innerHTML = `
            <div class="cart-content-wrapper">
                <div class="cart-item">
                    <img src="./img/Rectangle Copy.png" alt="Sneaker Thumbnail">
                    <div class="cart-item-details">
                        <p>Fall Limited Edition Sneakers</p>
                        <p>$125.00 x ${totalInCart} <span class="total-price">$${finalPrice}</span></p>
                    </div>
                    <button class="delete-btn" id="clear-item-btn">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
                <button class="checkout-btn">Checkout</button>
            </div>
        `;
        
        // O'chirish (Trash) tugmasiga hodisa biriktirish
        document.getElementById('clear-item-btn').addEventListener('click', () => {
            totalInCart = 0;
            renderCart();
        });
    } else {
        // Savatchada mahsulot qolmagan holat
        cartBadge.style.display = 'none';
        cartBody.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    }
}

// 6. Galereya: Kichik rasmlarga bosganda asosiy rasm o'zgarishi
thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
        document.querySelector('.thumb.active').classList.remove('active');
        thumbnail.classList.add('active');
        
        const currentSrc = thumbnail.querySelector('img').getAttribute('src');
        mainImg.setAttribute('src', currentSrc);
    });
});
