export default class AlertConfirm {
    constructor() {
        this.overlay = document.getElementById("alertOverlay");

        if (!this.overlay) {
            console.error("❌ ERRO: Elemento #alertOverlay não encontrado no DOM.");
            return;
        }

        this.titleEl = this.overlay.querySelector(".alert-title");
        this.msgEl = this.overlay.querySelector(".alert-message");
        this.yesBtn = this.overlay.querySelector(".alert-btn-yes");
        this.noBtn = this.overlay.querySelector(".alert-btn-no");

        this.init();
    }

    showAlert() {
        this.overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    hideAlert() {
        this.overlay.classList.remove("active");
        document.body.style.overflow = "auto";
    }

    init() {
        // Fecha clicando fora
        this.overlay.addEventListener("click", (e) => {
            if (e.target === this.overlay) this.hideAlert();
        });

        // Fecha com ESC
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") this.hideAlert();
        });
    }

    show(title, message, onYes, onNo) {
        if (!this.overlay) return;

        this.titleEl.textContent = title;
        this.msgEl.textContent = message;

        this.yesBtn.onclick = () => {
            if (onYes) onYes();
            this.hideAlert();
        };

        this.noBtn.onclick = () => {
            if (onNo) onNo();
            this.hideAlert();
        };

        this.showAlert();
    }
}
