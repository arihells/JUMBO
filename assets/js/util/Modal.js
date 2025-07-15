class Modal {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.modals = document.querySelectorAll('.modal');

		this.openButtons = document.querySelectorAll('.js--modal-open');
		this.closeButtons = document.querySelectorAll('.js--modal-close, .js--modal-close-footer');

		this.setupEvents();
	}

	open(modal) {
		modal.style.display = 'block';
		document.body.style.overflow = 'hidden';
	}

	close(modal) {
		modal.style.display = 'none';
		document.body.style.overflow = 'auto';
	}

	setupEvents() {
		// Abrir modal baseado no data-target
		this.openButtons.forEach(btn => {
			const targetId = btn.dataset.target;
			const modal = document.getElementById(targetId);

			if (modal) {
				btn.addEventListener('click', (e) => {
					e.preventDefault();
					this.open(modal);
				});
			}
		});

		// Fechar ao clicar fora do modal
		this.modals.forEach(modal => {
			window.addEventListener('click', (e) => {
				if (e.target === modal) {
					this.close(modal);
				}
			});
		});

		// Fechar pelos botões com data-close
		this.closeButtons.forEach(btn => {
			const modal = btn.closest('.modal');
			if (modal) {
				btn.addEventListener('click', () => this.close(modal));
			}
		});
	}
}

export default new Modal();