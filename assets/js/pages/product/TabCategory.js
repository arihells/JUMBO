class TabCategory {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.tabButtons = document.querySelectorAll('.tab-button');
		this.tabContents = document.querySelectorAll('.tab-content');
		this.categoryFilter = document.getElementById('categoryFilter');
		this.sortBy = document.getElementById('sortBy');
		this.clearFilters = document.getElementById('clearFilters');

		this.currentTab = document.querySelector('.tab-button.active')?.dataset.tab || '';

		if (!this.tabButtons.length || !this.tabContents.length) return;

		this.bindEvents();
		this.sortBy.value = 'price-asc';
		this.applyFiltersAndSorting(false); // inicia mostrando tudo
	}

	bindEvents() {
		this.tabButtons.forEach(button => {
			button.addEventListener('click', (event) => {
				const targetTab = event.currentTarget.getAttribute('data-tab');
				this.currentTab = targetTab;

				this.tabButtons.forEach(btn => btn.classList.remove('active'));
				this.tabContents.forEach(content => content.classList.remove('active'));

				event.currentTarget.classList.add('active');
				document.getElementById(targetTab).classList.add('active');

				this.categoryFilter.value = '';
				this.sortBy.value = 'price-asc';
				this.applyFiltersAndSorting(false); // reseta filtros ao trocar aba
			});
		});

		if (this.categoryFilter) {
			this.categoryFilter.addEventListener('change', () => this.applyFiltersAndSorting());
		}

		if (this.sortBy) {
			this.sortBy.addEventListener('change', () => this.applyFiltersAndSorting());
		}

		if (this.clearFilters) {
			this.clearFilters.addEventListener('click', () => {
				this.categoryFilter.value = '';
				this.sortBy.value = 'price-asc';
				this.applyFiltersAndSorting(false);
			});
		}
	}

	applyFiltersAndSorting(clear = false) {
		if (!this.currentTab) return;

		const currentContainer = document.getElementById(this.currentTab);
		if (!currentContainer) return;

		const grid = currentContainer.querySelector('.products-grid');
		if (!grid) return;

		const allCards = Array.from(grid.querySelectorAll('.product-card'));

		// Filtragem
		let filteredCards = allCards;
		if (!clear && this.categoryFilter?.value) {
			const selected = this.categoryFilter.value;
			filteredCards = allCards.filter(card => card.dataset.subCategory === selected);
		}

		// Oculta todos
		allCards.forEach(card => (card.style.display = 'none'));

		// Mostra apenas os filtrados
		filteredCards.forEach(card => (card.style.display = ''));

		console.log(this.sortBy.value);

		// Ordenação
		if (!clear && this.sortBy.value) {
			const sortOption = this.sortBy.value;

			console.log(sortOption);

			filteredCards.sort((a, b) => {
				const getValue = (card, key) =>
					key === 'name' ? card.dataset.name.toLowerCase() : parseFloat(card.dataset[key]);

				switch (sortOption) {
					case 'price-asc': return getValue(a, 'price') - getValue(b, 'price');
					case 'price-desc': return getValue(b, 'price') - getValue(a, 'price');
					case 'weight-asc': return getValue(a, 'weight') - getValue(b, 'weight');
					case 'weight-desc': return getValue(b, 'weight') - getValue(a, 'weight');
					case 'name-asc': return getValue(a, 'name') > getValue(b, 'name') ? 1 : -1;
					case 'name-desc': return getValue(a, 'name') < getValue(b, 'name') ? 1 : -1;
					default: return getValue(b, 'price') - getValue(a, 'price');
				}
			});

			// Reordena no DOM
			filteredCards.forEach(card => grid.appendChild(card));
		}
	}
}

export default new TabCategory();
