class TabCategory {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.tabButtons = document.querySelectorAll('.tab-button');
		this.tabContents = document.querySelectorAll('.tab-content');

        if (!this.tabButtons || !this.tabContents) return;

		this.bindEvents();
	}

	bindEvents() {
		this.tabButtons.forEach(button => {
			button.addEventListener('click', (event) => {
				const targetTab = event.currentTarget.getAttribute('data-tab');

				// Remove active class from all buttons and contents
				this.tabButtons.forEach(btn => btn.classList.remove('active'));
				this.tabContents.forEach(content => content.classList.remove('active'));

				// Add active class to clicked button and corresponding content
				event.currentTarget.classList.add('active');
				document.getElementById(targetTab).classList.add('active');

				if (typeof appState !== 'undefined') {
					appState.currentTab = targetTab;
				}
			});
		});
	}
}

export default new TabCategory();