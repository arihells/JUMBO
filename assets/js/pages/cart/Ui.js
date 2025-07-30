
import { appState } from './AppState.js';
import { getCartTotal, getCurrentWeight, updateQuantity, removeFromCart } from './Cart.js';

export function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartWeight = document.getElementById('cart-weight');
    const cartTotal = document.getElementById('cart-total');

    const totalItems = appState.cart.reduce((total, item) => total + item.quantity, 0);
    const totalWeight = getCurrentWeight();
    const totalPrice = getCartTotal();

    if (cartCount) cartCount.textContent = totalItems;
    if (cartWeight) {
        cartWeight.textContent = totalWeight.toFixed(2);
        const pct = (totalWeight / appState.weightLimit) * 100;
        cartWeight.style.color = pct > 90 ? '#dc3545' : pct > 70 ? '#ffc107' : '#28a745';
    }
    if (cartTotal) cartTotal.textContent = totalPrice.toFixed(2);
}

export function updateAddToCartButtons() {
    const currentWeight = getCurrentWeight();
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        const card = btn.closest('.product-card');
        const weight = parseFloat(card.dataset.weight);
        if (currentWeight + weight > appState.weightLimit) {
            btn.disabled = true;
            btn.textContent = 'Peso Excedido';
        } else {
            btn.disabled = false;
            btn.textContent = 'Adicionar';
        }
    });
}

export function updateCartModal() {
    const container = document.getElementById('cart-modal-content');
    const containerItems = document.getElementById('cart-items');
    const modalWeight = document.getElementById('modal-weight');
    const modalTotal = document.getElementById('modal-total');
    const progress = document.getElementById('weight-progress');
    const clearCartBtn = document.getElementById('clear-cart');

    if (!container && !containerItems) return;

    container.style.alignContent = appState.cart.length === 0
        ? 'center'
        : 'flex-start';

    containerItems.innerHTML = appState.cart.length === 0
        ? '<p style="text-align: center; padding: 2rem; color: #6c757d;">Carrinho vazio</p>'
        : '';

    appState.cart.forEach(item => containerItems.appendChild(createCartItemElement(item)));

    clearCartBtn.style.display = appState.cart.length >= 4
        ? 'flex'
        : 'none';

    const totalWeight = getCurrentWeight();
    const totalPrice = getCartTotal();
    const pct = (totalWeight / appState.weightLimit) * 100;

    if (modalWeight) modalWeight.textContent = totalWeight.toFixed(2);
    if (modalTotal) modalTotal.textContent = totalPrice.toFixed(2);
    if (progress) {
        progress.style.width = Math.min(pct, 100) + '%';
        progress.style.background =
            pct > 90 ? '#dc3545' :
            pct > 70 ? 'linear-gradient(90deg, #ffc107 0%, #dc3545 100%)' :
            'linear-gradient(90deg, #28a745 0%, #ffc107 70%, #dc3545 100%)';
    }
}

function createCartItemElement(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <div class="item-info">
            <div class="item-name">${item.name}</div>
            <div class="item-details">R$ ${item.price.toFixed(2)} • ${item.weight}kg cada</div>
        </div>
        <div class="item-quantity">
            <button class="quantity-btn" onclick="window.updateQuantity('${item.id}', -1)">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="quantity-btn" onclick="window.updateQuantity('${item.id}', 1)">+</button>
        </div>
        <button class="remove-item" onclick="window.removeFromCart('${item.id}')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6H5H21M8 6V4C8 3.4 8.4 3 9 3H15C15.6 3 16 3.4 16 4V6M19 6V20C19 20.6 18.6 21 18 21H6C5.4 21 5 20.6 5 20V6H19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </button>
    `;
    return div;
}