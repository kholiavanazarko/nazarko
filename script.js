// Telegram Bot Configuration
const TELEGRAM_BOT_TOKEN = '8309178501:AAG472IsYFuWBcZ-ZpD_0uG7c__yrSOo9B8'; // Замініть на токен вашого бота
const TELEGRAM_CHAT_ID = '6338092457'; // Замініть на ваш chat ID

// Products Data
const products = [
    {
        id: 1,
        name: 'Елітний годинник',
        price: 5999,
        oldPrice: 7999,
        image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500',
        category: 'accessories',
        badge: 'sale',
        discount: 25,
        description: 'Преміум швейцарський годинник з автоматичним механізмом. Водонепроникний до 100 метрів.'
    },
    {
        id: 2,
        name: 'Бездротові навушники',
        price: 3499,
        oldPrice: null,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        category: 'electronics',
        badge: 'new',
        discount: 0,
        description: 'Преміум звук з активним шумозаглушенням. Час роботи до 30 годин.'
    },
    {
        id: 3,
        name: 'Шкіряна сумка',
        price: 4299,
        oldPrice: 5999,
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500',
        category: 'accessories',
        badge: 'sale',
        discount: 28,
        description: 'Італійська натуральна шкіра. Ручна робота. Множина відділень.'
    },
    {
        id: 4,
        name: 'Смарт-годинник Pro',
        price: 8999,
        oldPrice: null,
        image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500',
        category: 'electronics',
        badge: 'new',
        discount: 0,
        description: 'Найновіша модель з AMOLED дисплеєм. Моніторинг здоров\'я 24/7.'
    },
    {
        id: 5,
        name: 'Дизайнерські окуляри',
        price: 2799,
        oldPrice: 3999,
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500',
        category: 'accessories',
        badge: 'sale',
        discount: 30,
        description: 'Захист UV400. Поляризовані лінзи. Титанова оправа.'
    },
    {
        id: 6,
        name: 'Портативна колонка',
        price: 1999,
        oldPrice: null,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        category: 'electronics',
        badge: 'new',
        discount: 0,
        description: 'Потужний бас. Водонепроникна IPX7. Bluetooth 5.0.'
    },
    {
        id: 7,
        name: 'Пукікакі',
        price: 12345,
        oldPrice: null,
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
        category: 'special',
        badge: 'new',
        discount: 0,
        description: 'Ексклюзивний преміум товар. Обмежена колекція. Унікальний дизайн та якість.'
    }
];

// State
let cart = [];
let currentUser = null;
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    createParticles();
    loadCart();
});

function initializeApp() {
    renderProducts();
    setupEventListeners();
    updateCartUI();
}

// Particles Animation
function createParticles() {
    const container = document.getElementById('particles-container');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        container.appendChild(particle);
    }
}

// Event Listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.dataset.page;
            navigateToPage(page);
        });
    });

    // Cart
    document.getElementById('cart-btn').addEventListener('click', toggleCart);
    document.getElementById('close-cart').addEventListener('click', toggleCart);
    
    // Checkout
    document.getElementById('checkout-btn').addEventListener('click', openCheckout);
    
    // Auth
    document.getElementById('user-btn').addEventListener('click', openAuthModal);
    
    // Modals
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModals);
    });
    
    document.getElementById('overlay').addEventListener('click', closeModals);
    
    // Auth tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            const tabName = e.target.dataset.tab;
            switchAuthTab(tabName);
        });
    });
    
    // Forms
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    document.getElementById('checkout-form').addEventListener('submit', handleCheckout);
    document.getElementById('contact-form').addEventListener('submit', handleContactForm);
    
    // Filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const filter = e.target.dataset.filter;
            filterProducts(filter);
        });
    });
    
    // Explore button
    document.getElementById('explore-btn').addEventListener('click', () => {
        navigateToPage('catalog');
    });
}

// Navigation
function navigateToPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    
    document.getElementById(`${page}-page`).classList.add('active');
    document.querySelector(`[data-page="${page}"]`).classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Products
function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    
    let filteredProducts = products;
    
    if (currentFilter === 'sale') {
        filteredProducts = products.filter(p => p.badge === 'sale');
    } else if (currentFilter === 'new') {
        filteredProducts = products.filter(p => p.badge === 'new');
    }
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.badge ? `<span class="badge badge-${product.badge}">${product.badge === 'sale' ? '-' + product.discount + '%' : 'NEW'}</span>` : ''}
            <button class="btn-quick-view" data-id="${product.id}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
            </button>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">
                <span class="price">${product.price.toLocaleString()} грн</span>
                ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toLocaleString()} грн</span>` : ''}
            </div>
            <button class="btn-add-cart" data-id="${product.id}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Додати в кошик
            </button>
        </div>
    `;
    
    card.querySelector('.btn-add-cart').addEventListener('click', () => addToCart(product.id));
    card.querySelector('.btn-quick-view').addEventListener('click', () => openProductModal(product.id));
    card.querySelector('.product-image').addEventListener('click', () => openProductModal(product.id));
    
    return card;
}

function filterProducts(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
    renderProducts();
}

// Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('modal-product-image').src = product.image;
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-price').textContent = product.price.toLocaleString() + ' грн';
    document.getElementById('modal-product-description').textContent = product.description;
    
    const oldPriceEl = document.getElementById('modal-product-old-price');
    if (product.oldPrice) {
        oldPriceEl.textContent = product.oldPrice.toLocaleString() + ' грн';
        oldPriceEl.style.display = 'inline';
    } else {
        oldPriceEl.style.display = 'none';
    }
    
    const badgesEl = document.getElementById('modal-product-badges');
    badgesEl.innerHTML = product.badge ? `<span class="badge badge-${product.badge}">${product.badge === 'sale' ? 'ЗНИЖКА -' + product.discount + '%' : 'НОВИНКА'}</span>` : '';
    
    const addBtn = document.getElementById('modal-add-to-cart');
    addBtn.onclick = () => {
        addToCart(productId);
        closeModals();
    };
    
    document.getElementById('product-modal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showNotification('Товар додано в кошик!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cart-items');
    const cartBadge = document.querySelector('.cart-badge');
    const totalPrice = document.querySelector('.total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalCost = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartBadge.textContent = totalItems;
    totalPrice.textContent = totalCost.toLocaleString() + ' грн';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Ваш кошик порожній</p>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">${item.price.toLocaleString()} грн</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="btn-remove" onclick="removeFromCart(${item.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

// Auth
function openAuthModal() {
    document.getElementById('auth-modal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    if (tab === 'login') {
        document.getElementById('login-form').style.display = 'block';
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('auth-title').textContent = 'Вхід';
    } else {
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'block';
        document.getElementById('auth-title').textContent = 'Реєстрація';
    }
}

function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    currentUser = {
        email: formData.get('email')
    };
    closeModals();
    showNotification('Ви успішно увійшли!');
}

function handleRegister(e) {
    e.preventDefault();
    const form = e.target;
    currentUser = {
        name: form.querySelector('input[type="text"]').value,
        email: form.querySelector('input[type="email"]').value,
        phone: form.querySelector('input[type="tel"]').value
    };
    closeModals();
    showNotification('Реєстрація успішна!');
}

// Checkout
function openCheckout() {
    if (cart.length === 0) return;
    
    const orderSummary = document.getElementById('order-summary');
    const orderTotal = document.getElementById('order-total-price');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    orderSummary.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>${(item.price * item.quantity).toLocaleString()} грн</span>
        </div>
    `).join('');
    
    orderTotal.textContent = total.toLocaleString() + ' грн';
    
    document.getElementById('cart-sidebar').classList.remove('active');
    document.getElementById('checkout-modal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

async function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = {
        surname: formData.get('surname'),
        name: formData.get('name'),
        patronymic: formData.get('patronymic'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        novaPoshta: formData.get('nova_poshta'),
        payment: formData.get('payment'),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    await sendToTelegram(orderData);
    
    cart = [];
    saveCart();
    updateCartUI();
    
    closeModals();
    document.getElementById('success-modal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Telegram Integration
async function sendToTelegram(orderData) {
    const message = `
🛍️ НОВЕ ЗАМОВЛЕННЯ!

👤 Клієнт:
ПІБ: ${orderData.surname} ${orderData.name} ${orderData.patronymic}
📱 Телефон: ${orderData.phone}
📧 Email: ${orderData.email}

📦 Доставка:
${orderData.novaPoshta}

💳 Спосіб оплати:
${orderData.payment === 'cash' ? 'При отриманні на Новій Пошті' : 'Наперед на карту'}

🛒 Товари:
${orderData.items.map(item => `${item.name} x ${item.quantity} - ${(item.price * item.quantity).toLocaleString()} грн`).join('\n')}

💰 Загальна сума: ${orderData.total.toLocaleString()} грн
    `.trim();
    
    try {
        const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: message,
                parse_mode: 'HTML'
            })
        });
        
        if (!response.ok) {
            console.error('Помилка відправки в Telegram');
        }
    } catch (error) {
        console.error('Помилка:', error);
    }
}

// Contact Form
async function handleContactForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const message = `
📧 НОВЕ ПОВІДОМЛЕННЯ З ФОРМИ КОНТАКТІВ

👤 Ім'я: ${formData.get('name') || 'Не вказано'}
📧 Email: ${formData.get('email') || 'Не вказано'}
📱 Телефон: ${formData.get('phone') || 'Не вказано'}

💬 Повідомлення:
${formData.get('message') || 'Не вказано'}
    `.trim();
    
    try {
        await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: message
            })
        });
        
        e.target.reset();
        showNotification('Повідомлення відправлено!');
    } catch (error) {
        console.error('Помилка:', error);
        showNotification('Помилка відправки. Спробуйте пізніше.');
    }
}

// Modals
function closeModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.getElementById('overlay').classList.remove('active');
}

// Notifications
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Make functions global for inline event handlers
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;