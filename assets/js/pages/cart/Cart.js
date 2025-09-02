import { appState, saveCart } from './AppState.js';
import { updateCartDisplay, updateCartModal, updateAddToCartButtons } from './Ui.js';
import { showAlert } from '../../util/Alert.js';

function dispatchCartUpdated() {
    const event = new CustomEvent("cart:updated");
    document.dispatchEvent(event);
}

export function addToCart(product) {
    const existing = appState.cart.find(p => p.id === product.id);
    const currentWeight = getCurrentWeight();

    if (currentWeight + product.weight > appState.weightLimit) {
        showAlert(`Limite de peso excedido! Máximo: ${appState.weightLimit}kg`, 'error');
        return;
    }

    if (existing) {
        existing.quantity += 1;
    } else {
        appState.cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartDisplay();
    updateAddToCartButtons();
    showAlert('Produto adicionado ao carrinho!', 'success');
    dispatchCartUpdated();
}

export function removeFromCart(productId) {
    appState.cart = appState.cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    updateCartModal();
    updateAddToCartButtons();
    dispatchCartUpdated();
}

export function updateQuantity(productId, change) {
    const item = appState.cart.find(item => item.id === productId);
    if (!item) return;

    const newQuantity = item.quantity + change;
    const weightDiff = change * item.weight;
    const currentWeight = getCurrentWeight();

    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    if (change > 0 && currentWeight + weightDiff > appState.weightLimit) {
        showAlert('Limite de peso excedido!', 'error');
        return;
    }

    item.quantity = newQuantity;
    saveCart();
    updateCartDisplay();
    updateCartModal();
    updateAddToCartButtons();
    dispatchCartUpdated();
}

export function clearCart() {
    appState.cart = [];
    saveCart(); // 🔥 também limpa no localStorage
    updateCartDisplay();
    updateCartModal();
    updateAddToCartButtons();
    dispatchCartUpdated();
    localStorage.removeItem("freeShippingUnlocked");
    showAlert("Carrinho limpo!", "success");
}

export function getCurrentWeight() {
    return appState.cart.reduce((total, item) => total + item.weight * item.quantity, 0);
}

export function getCartTotal() {
    return appState.cart.reduce((total, item) => total + item.price * item.quantity, 0);
}