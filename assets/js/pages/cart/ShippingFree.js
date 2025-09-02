import { appState } from './AppState.js';
import { getCartTotal, getCurrentWeight } from './Cart.js';

export class ShippingFree {
    constructor() {
        this.cart = { total: 0, itemCount: 0, weight: 0 };
        this.freeShippingThreshold = 99.0;

        document.addEventListener("DOMContentLoaded", () => this.init());
        document.addEventListener("cart:updated", () => this.updateBadge());
    }

    init() {
        this.badge = document.getElementById("shippingBadge");
        this.progressFill = document.getElementById("progressFill");
        this.progressText = document.getElementById("progressText");
        this.updateBadge();
    }

    loadCartState() {
        this.cart.total = getCartTotal();
        this.cart.weight = getCurrentWeight();
        this.cart.itemCount = appState.cart.reduce((sum, i) => sum + i.quantity, 0);
    }

    updateBadge() {
        this.loadCartState();
        if (!this.badge) return;

        const remaining = this.freeShippingThreshold - this.cart.total;
        const progress = Math.min((this.cart.total / this.freeShippingThreshold) * 100, 100);

        this.progressFill.style.width = `${progress}%`;

        if (remaining <= 0) {
            if (!localStorage.getItem("freeShippingUnlocked")) {
                this.showSuccessState();
                localStorage.setItem("freeShippingUnlocked", "true");
            } else {
                this.badge.classList.add("success");
                this.progressText.textContent = "Frete Grátis Liberado! 🎉";
            }
        } else {
            this.showProgressState(remaining, progress);
            localStorage.removeItem("freeShippingUnlocked");
        }
    }

    showProgressState(remaining) {
        this.progressText.textContent = `Faltam R$ ${remaining.toFixed(2).replace(".", ",")}`;
    }

    showSuccessState() {
        this.badge.classList.add("success");
        this.progressText.textContent = "Frete Grátis Liberado! 🎉";
        setTimeout(() => this.createConfetti(), 300);
    }

    createConfetti() {
        const colors = ["#B19CD9", "#A8D8EA", "#4ECDC4", "#FFB74D", "#FF6B6B"];
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const confetti = document.createElement("div");
                confetti.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}vw;
                    top: -10px;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1002;
                    animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
                `;
                document.body.appendChild(confetti);
                setTimeout(() => confetti.remove(), 5000);
            }, i * 100);
        }
    }
}

export const shippingFree = new ShippingFree();

const style = document.createElement("style");
style.textContent = `
  @keyframes confettiFall {
    to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(style);
