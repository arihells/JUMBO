
import { updateCartModal } from './Ui.js';

class CartModal {
    constructor() {
        document.addEventListener('DOMContentLoaded', this.init.bind(this));
    }

    init() {
        this.modal = document.getElementById("cartModal");
        this.overlay = document.getElementById("modalOverlay");
        this.openBtn = document.getElementById("openCartBtn");
        this.closeBtn = document.getElementById("closeCartBtn");
        this.containerProduct = document.querySelector(".container-product");

        if (!this.modal || !this.overlay) return;

        this.setupEventListeners();
        this.setupBodyScrollPrevention();
    }

    setupEventListeners() {
        if (this.openBtn) this.openBtn.addEventListener("click", () => this.openModal());
        if (this.closeBtn) this.closeBtn.addEventListener("click", () => this.closeModal());
        this.overlay.addEventListener("click", () => this.closeModal());

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && this.isModalOpen()) this.closeModal();
        });
    }

    openModal() {
        this.modal.classList.add("active");
        this.overlay.classList.add("active");
        document.body.style.overflow = "hidden";

        if (this.containerProduct) {
            setTimeout(() => this.containerProduct.style.transform = "translateX(-10px)", 100);
        }

        updateCartModal();
    }

    closeModal() {
        this.modal.classList.remove("active");
        this.overlay.classList.remove("active");
        document.body.style.overflow = "";
        if (this.containerProduct) this.containerProduct.style.transform = "";
    }

    isModalOpen() {
        return this.modal.classList.contains("active");
    }

    setupBodyScrollPrevention() {
        let scrollY = 0;

        const lockBody = () => {
            scrollY = window.scrollY;
            document.body.style.position = "fixed";
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = "100%";
        };

        const unlockBody = () => {
            document.body.style.position = "";
            document.body.style.top = "";
            document.body.style.width = "";
            window.scrollTo(0, scrollY);
        };

        const originalOpen = this.openModal.bind(this);
        const originalClose = this.closeModal.bind(this);

        this.openModal = () => {
            originalOpen();
            lockBody();
        };

        this.closeModal = () => {
            originalClose();
            unlockBody();
        };
    }
}

export const cartModal = new CartModal();
