class NavbarCart {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.navbar = document.getElementById('cart-navbar');
		if (!this.navbar) return;

		// Bind para métodos
		this.makeNavbarSticky = this.makeNavbarSticky.bind(this);
		this.handleResize = this.handleResize.bind(this);

		// Eventos
		window.addEventListener('scroll', this.makeNavbarSticky);
		window.addEventListener('resize', this.handleResize);

		// Observa mudanças no DOM (ex: abrir aba/tab)
		this.observeDomChanges();

		// Execução inicial
		this.makeNavbarSticky();
		this.smoothScrollPolyfill();

		this.initialPageOffset = this.navbar.offsetTop;
	}

	makeNavbarSticky() {
		const navbarTop = this.navbar.getBoundingClientRect().top;
	
		// Se a navbar passou do topo da viewport, fixa no topo
		if (navbarTop <= 0 && !this.navbar.classList.contains('sticky-top')) {
			this.navbar.classList.add('sticky-top');
			this.navbar.style.position = 'fixed';
			this.navbar.style.top = '0';
			this.navbar.style.transform = 'none';
			this.navbar.style.margin = '0 auto';
			this.navbar.style.maxWidth = '100%';
			this.navbar.style.borderRadius = '0';
			document.body.style.paddingTop = this.navbar.offsetHeight + 'px';
		}
	
		// Se a navbar está acima do topo (scroll voltou), retorna ao meio
		if (window.pageYOffset <= this.initialPageOffset) {
			this.navbar.classList.remove('sticky-top');
			this.navbar.style.position = 'relative';
			this.navbar.style.margin = '0 auto 2em auto';
			this.navbar.style.maxWidth = '1100px';
			this.navbar.style.borderRadius = '10px';
			document.body.style.paddingTop = '0';
		}
	}	

	handleResize() {
		this.makeNavbarSticky();
	}

	observeDomChanges() {
		const observer = new MutationObserver(() => {
			clearTimeout(this.mutationTimeout);
			this.mutationTimeout = setTimeout(() => {
				this.makeNavbarSticky();
			}, 50); // debounce leve para evitar loop
		});
	
		observer.observe(document.getElementById('tab-content') || document.body, {
			childList: true,
			subtree: true,
			attributes: true
		});
	}	
	
	smoothScrollPolyfill() {
		if (!window.requestAnimationFrame) {
			window.requestAnimationFrame = function(callback) {
				return setTimeout(callback, 16);
			};
		}

		if (!Element.prototype.scrollIntoView) {
			Element.prototype.scrollIntoView = function() {
				const element = this;
				const targetPosition = element.offsetTop;
				const startPosition = window.pageYOffset;
				const distance = targetPosition - startPosition;
				const duration = 1000;
				let start = null;

				function animation(currentTime) {
					if (start === null) start = currentTime;
					const timeElapsed = currentTime - start;
					const run = ease(timeElapsed, startPosition, distance, duration);
					window.scrollTo(0, run);
					if (timeElapsed < duration) requestAnimationFrame(animation);
				}

				function ease(t, b, c, d) {
					t /= d / 2;
					if (t < 1) return c / 2 * t * t + b;
					t--;
					return -c / 2 * (t * (t - 2) - 1) + b;
				}

				requestAnimationFrame(animation);
			};
		}
	}
}

export default new NavbarCart();
