class CustomSelect {
	constructor(containerSelector) {
		this.container = document.querySelector(containerSelector);
		if (!this.container) return;

		this.init();
	}

	init() {
		// Seleciona apenas selects que ainda não foram inicializados
		this.customSelects = this.container.querySelectorAll('.custom-select:not([data-initialized])');

		this.customSelects.forEach(select => {
			select.setAttribute('data-initialized', 'true'); // Evita reprocessar o mesmo select

			const selected = select.querySelector('.selected');
			const optionsContainer = select.querySelector('.options');
			const arrow = select.querySelector('.select-arrow');

			selected.addEventListener('click', (e) => {
				e.stopPropagation();
				const isOpen = select.classList.contains('open');
				this.closeAllSelects();
				if (!isOpen) {
					select.classList.add('open');
					arrow.classList.add('rotated');
				}
			});

			optionsContainer.querySelectorAll('div').forEach(option => {
				option.addEventListener('click', () => {
					this.selectOption(select, option);
				});
			});
		});

		// Fecha selects ao clicar fora
		document.addEventListener('click', () => this.closeAllSelects());
	}

	closeAllSelects(except = null) {
		this.container.querySelectorAll('.custom-select').forEach(select => {
			const arrow = select.querySelector('.select-arrow');
			if (select !== except) {
				select.classList.remove('open');
				if (arrow) arrow.classList.remove('rotated');
			}
		});
	}

	selectOption(select, option) {
		const selected = select.querySelector('.selected');
		const value = option.getAttribute('data-value');
		const text = option.textContent;

		selected.textContent = text;
		select.dataset.value = value;
		select.classList.remove('open');

		// Dispara evento customizado se for filter-controls
		if (this.container.classList.contains('filter-controls')) {
			const event = new CustomEvent('custom-select', {
				detail: {
					category: select.dataset.category,
					value: value,
					type: select.classList.contains('category-filter') ? 'category' : 'sort'
				}
			});
			document.dispatchEvent(event);
		}
	}
}

export default CustomSelect;