class ProductsList {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.tabButtons = document.querySelectorAll('.tab-button');
		this.tabContents = document.querySelectorAll('.tab-content');
		this.currentTab = document.querySelector('.tab-button.active')?.dataset.tab || '';

		if (!this.tabButtons.length || !this.tabContents.length) return;

		this.bindEvents();
		this.applyFiltersAndSorting(false); // mostrar tudo inicialmente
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

				const filter = this.getCategoryFilter();
				const sort = this.getSortBy();

				if (filter) filter.value = '';
				if (sort) sort.value = 'price-asc';

				this.applyFiltersAndSorting(false);
			});
		});

		// Eventos para filtros e ordenação de cada aba
		this.tabContents.forEach(tab => {
			const category = tab.id;

			const filterSelect = tab.querySelector(`.category-filter[data-category="${category}"]`);
			const sortSelect = tab.querySelector(`.sort-filter[data-category="${category}"]`);
			const clearBtn = tab.querySelector(`.clear-filters[data-category="${category}"]`);

			if (filterSelect) {
				filterSelect.addEventListener('change', () => this.applyFiltersAndSorting());
			}

			if (sortSelect) {
				sortSelect.addEventListener('change', () => this.applyFiltersAndSorting());
			}

			if (clearBtn) {
				clearBtn.addEventListener('click', () => {
					if (filterSelect) filterSelect.value = '';
					if (sortSelect) sortSelect.value = 'price-asc';
					this.applyFiltersAndSorting(false);
				});
			}
		});
	}

	getCategoryFilter() {
		return document.querySelector(`#${this.currentTab} .category-filter[data-category="${this.currentTab}"]`);
	}

	getSortBy() {
		return document.querySelector(`#${this.currentTab} .sort-filter[data-category="${this.currentTab}"]`);
	}

	applyFiltersAndSorting(clear = false) {
		if (!this.currentTab) return;

		const currentContainer = document.getElementById(this.currentTab);
		if (!currentContainer) return;

		const grid = currentContainer.querySelector('.products-grid');
		if (!grid) return;

		const allCards = Array.from(grid.querySelectorAll('.product-card'));

		// Obter os filtros da aba atual
		const filter = this.getCategoryFilter();
		const sortBy = this.getSortBy();

		// Filtragem por subcategoria
		let filteredCards = allCards;
		if (!clear && filter?.value) {
			const selected = filter.value;
			filteredCards = allCards.filter(card => card.dataset.subCategory === selected);
		}

		// Ocultar todos
		allCards.forEach(card => card.style.display = 'none');

		// Mostrar apenas os filtrados
		filteredCards.forEach(card => card.style.display = '');

		// Ordenação
		if (!clear && sortBy?.value) {
			const sortOption = sortBy.value;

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
					default: return 0;
				}
			});

			// Reordenar no DOM
			filteredCards.forEach(card => grid.appendChild(card));
		}
	}
}

export default new ProductsList();