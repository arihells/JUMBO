import OnLoadAnimation from '../util/OnLoadAnimation.js';
import SetupAccordion from '../util/SetupAccordion.js';
import CustomSelect from '../util/CustomSelect.js';

class Support {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		new OnLoadAnimation('.header-info-support, .main-section-support');
		new SetupAccordion('.accordion-faq');
		new CustomSelect('.contact-form');
		this.addHoverEffects();
	}

	addHoverEffects() {
		const documentCards = document.querySelectorAll('.document-card');

		documentCards.forEach(card => {
			card.addEventListener('mouseenter', () => {
				card.style.transform = 'translateY(-4px) scale(1.02)';
			});

			card.addEventListener('mouseleave', () => {
				card.style.transform = 'translateY(0) scale(1)';
			});
		});
	}
}

export default new Support();
