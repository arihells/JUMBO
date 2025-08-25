import { cartModal } from './CartModal.js';
import { addToCart, removeFromCart, updateQuantity } from './Cart.js';
import { updateCartDisplay, updateCartModal, updateAddToCartButtons } from './Ui.js';
import { appState } from './AppState.js';
import { showAlert } from '../../util/Alert.js';
import AlertConfirm from '../../util/AlertConfirm.js';

class MainApp {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.initStore();
		this.initCheckout();
		updateCartDisplay();
		this.confirmAlert = new AlertConfirm();
	}

	initStore() {
		document.querySelectorAll('.add-to-cart').forEach(button => {
			button.addEventListener('click', function () {
				const card = this.closest('.product-card');
				const product = {
					id: card.dataset.id,
					name: card.dataset.name,
					price: parseFloat(card.dataset.price),
					weight: parseFloat(card.dataset.weight)
				};

				addToCart(product);
			});
		});
	}

	initCheckout() {
		// const checkoutBtn = document.getElementById('checkout-btn');
		const clearCartBtn = document.getElementById('clear-cart');

		/*
		if (checkoutBtn) {
			checkoutBtn.addEventListener('click', () => {
				if (appState.cart.length === 0) {
					showAlert('Carrinho vazio!', 'error');
					return;
				}
				document.getElementById('cartModal')?.classList.remove('active');
				document.getElementById('checkout-modal')?.classList.add('active');
			});
		}
		*/

		if (clearCartBtn) {
			clearCartBtn.addEventListener('click', () => {
				this.confirmAlert.show(
					"Limpar Carrinho",
					"Tem certeza que deseja limpar o carrinho?",
					() => {
						appState.cart = [];
						updateCartDisplay();
						updateCartModal();
						updateAddToCartButtons();
						showAlert("Carrinho limpo!", "success");
					}
				);
			});
		}
	}
}

// Permite uso global (ex: HTML onclick)
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

export default new MainApp();