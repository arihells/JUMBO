class ProductsList {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.tabButtons = document.querySelectorAll('.tab-button');
		this.tabContents = document.querySelectorAll('.tab-content');
		this.searchInputs = document.querySelectorAll('.search-input');
		this.currentTab = document.querySelector('.tab-button.active')?.dataset.tab || '';

		if (!this.tabButtons.length || !this.tabContents.length) return;

		this.bindEvents();
		this.bindSearchEvents();
		this.initCustomSelects();
		this.applyFiltersAndSorting(false);
	}

	initCustomSelects() {
		const closeAllSelects = (except = null) => {
			document.querySelectorAll('.custom-select').forEach(select => {
				const arrow = select.querySelector('.select-arrow');

				if (select !== except){
					select.classList.remove('open');
					arrow.classList.remove('rotated');
				} 
			});
		};

		document.querySelectorAll('.custom-select').forEach(select => {
			const selected = select.querySelector('.selected');
			const options = select.querySelector('.options');
			const arrow = select.querySelector('.select-arrow');

			selected.addEventListener('click', (e) => {
				e.stopPropagation();
				const isOpen = select.classList.contains('open');
				closeAllSelects();
				if (!isOpen){
					select.classList.add('open');
					arrow.classList.add('rotated');
				}
			});

			options.querySelectorAll('div').forEach(option => {
				option.addEventListener('click', () => {
					const value = option.getAttribute('data-value');
					const text = option.textContent;

					selected.textContent = text;
					select.dataset.value = value;
					select.classList.remove('open');

					const event = new CustomEvent('custom-select', {
						detail: {
							category: select.dataset.category,
							value: value,
							type: select.classList.contains('category-filter') ? 'category' : 'sort'
						}
					});
					document.dispatchEvent(event);
				});
			});
		});

		document.addEventListener('click', () => closeAllSelects());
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

				// Resetar filtros
				const filter = this.getCategoryFilter();
				const sort = this.getSortBy();
				const searchInput = document.querySelector(`.search-input[data-category="${this.currentTab}"]`);

				if (filter) {
					filter.querySelector('.selected').textContent = 'Todas as categorias';
					filter.dataset.value = '';
				}

				if (sort) {
					sort.querySelector('.selected').textContent = 'Menor Preço';
					sort.dataset.value = 'price-asc';
				}

				if (searchInput) {
					searchInput.value = '';
				}

				this.applyFiltersAndSorting(false);
			});
		});

		document.addEventListener('custom-select', (e) => {
			const { category, type } = e.detail;
			if (category !== this.currentTab) return;

			if (type === 'category' || type === 'sort') {
				this.applyFiltersAndSorting();
			}
		});

		this.tabContents.forEach(tab => {
			const category = tab.id;
			const clearBtn = tab.querySelector(`.clear-filters[data-category="${category}"]`);
			const filter = tab.querySelector(`.category-filter[data-category="${category}"]`);
			const sort = tab.querySelector(`.sort-filter[data-category="${category}"]`);
			const search = tab.querySelector(`.search-input[data-category="${category}"]`);

			if (clearBtn) {
				clearBtn.addEventListener('click', () => {
					if (filter) {
						filter.querySelector('.selected').textContent = 'Todas as categorias';
						filter.dataset.value = '';
					}
					if (sort) {
						sort.querySelector('.selected').textContent = 'Menor Preço';
						sort.dataset.value = 'price-asc';
					}
					if (search) {
						search.value = '';
					}
					this.applyFiltersAndSorting(false);
				});
			}
		});
	}

	bindSearchEvents() {
		this.searchInputs.forEach(input => {
			input.addEventListener('input', () => {
				if (input.dataset.category === this.currentTab) {
					this.applyFiltersAndSorting();
				}
			});

			input.addEventListener('keypress', (e) => {
				if (e.key === 'Enter' && input.dataset.category === this.currentTab) {
					this.applyFiltersAndSorting();
				}
			});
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
		let filteredCards = allCards;

		const filter = this.getCategoryFilter();
		const sortBy = this.getSortBy();
		const searchInput = document.querySelector(`.search-input[data-category="${this.currentTab}"]`);
		const searchTerm = searchInput?.value.toLowerCase().trim() || '';

		if (!clear && filter?.dataset.value) {
			const selected = filter.dataset.value;
			filteredCards = filteredCards.filter(card => card.dataset.subCategory === selected);
		}

		if (!clear && searchTerm) {
			filteredCards = filteredCards.filter(card => card.dataset.name.toLowerCase().includes(searchTerm));
		}

		// Ocultar todos
		allCards.forEach(card => card.style.display = 'none');

		// Mostrar os filtrados
		requestAnimationFrame(() => {
			filteredCards.forEach(card => card.style.display = '');
		});

		if (!clear && sortBy?.dataset.value) {
			const sortOption = sortBy.dataset.value;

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

			filteredCards.forEach(card => grid.appendChild(card));
		}
	}
}

export default new ProductsList();