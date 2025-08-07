class TabNavigation {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.setupTabs();
		this.setupAccordion();
		this.setupCardAnimations();
		this.setupRippleEffect();
	}

	setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabPanels = document.querySelectorAll('.tab-panel');
    
        if (!tabButtons.length || !tabPanels.length) return;
    
        // Fecha todos
        const closeAll = () => {
            tabButtons.forEach(btn => {
                btn.classList.remove('active')

                const arrow = btn.querySelector('.select-arrow');
                arrow.classList.remove('rotated');
            });
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                panel.style.maxHeight = '0';
            });
        };
    
        // Fecha ao clicar fora
        document.addEventListener('click', (e) => {
            const clickedInside = [...tabButtons, ...tabPanels].some(el => el.contains(e.target));
            if (!clickedInside) {
                closeAll();
            }
        });
    
        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
    
                const targetId = button.getAttribute('data-tab');
                const panel = document.getElementById(targetId);
                if (!panel) return;
    
                const isActive = panel.classList.contains('active');

                const arrow = button.querySelector('.select-arrow');
    
                // Tabs behavior
                tabButtons.forEach(btn => {
                    btn.classList.remove('active');
                    arrow.classList.remove('rotated');
                });
                
                tabPanels.forEach(p => {
                    p.classList.remove('active');
                    p.style.maxHeight = '0';
                });

                // Accordion behavior
                closeAll();
                if (!isActive) {
                    button.classList.add('active');
                    arrow.classList.add('rotated');
                    panel.classList.add('active');
                    panel.style.maxHeight = 'max-content';
                }
            });
        });
    
        // Atualiza estado em resize (ex: trocar entre mobile e desktop)
        window.addEventListener('resize', () => {
            closeAll();
        });
    }    

	setupAccordion() {
		const accordionHeaders = document.querySelectorAll('.accordion-header');
		if (!accordionHeaders.length) return;

		accordionHeaders.forEach(header => {
			header.addEventListener('click', () => {
				const accordionItem = header.parentElement;
				const accordionContent = accordionItem?.querySelector('.accordion-content');
				if (!accordionContent) return;

				const isActive = header.classList.contains('active');

				accordionHeaders.forEach(h => {
					h.classList.remove('active');
					const content = h.parentElement?.querySelector('.accordion-content');
					if (content) content.classList.remove('active');
				});

				if (!isActive) {
					header.classList.add('active');
					accordionContent.classList.add('active');
				}
			});
		});
	}

	setupCardAnimations() {
        const cards = document.querySelectorAll('.advantage-card');
        if (!cards.length) return;
    
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
    
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.target.isConnected) {
                    const el = entry.target;
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(20px)';
    
                    requestAnimationFrame(() => {
                        setTimeout(() => {
                            el.style.transition = 'all 0.6s ease';
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0)';
                        }, 100);
                    });
    
                    observer.unobserve(el);
                }
            });
        }, observerOptions);
    
        // Aguarda DOM pronto
        requestAnimationFrame(() => {
            cards.forEach(card => {
                if (card.isConnected) {
                    observer.observe(card);
                }
            });
        });
    }    
    

	createRipple(event) {
		const button = event.currentTarget;
		if (!button) return;

		const existingRipple = button.querySelector('.ripple');
		if (existingRipple) existingRipple.remove();

		const circle = document.createElement('span');
		const diameter = Math.max(button.clientWidth, button.clientHeight);
		const radius = diameter / 2;

		circle.style.width = circle.style.height = `${diameter}px`;
		circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
		circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
		circle.classList.add('ripple');

		button.appendChild(circle);
	}

	setupRippleEffect() {
		if (!document.getElementById('ripple-style')) {
			const style = document.createElement('style');
			style.id = 'ripple-style';
			style.textContent = `
				.tab-btn {
					position: relative;
					overflow: hidden;
				}
				.ripple {
					position: absolute;
					border-radius: 50%;
					background-color: rgba(255, 255, 255, 0.6);
					transform: scale(0);
					animation: ripple-animation 0.6s linear;
					pointer-events: none;
				}
				@keyframes ripple-animation {
					to {
						transform: scale(4);
						opacity: 0;
					}
				}
			`;
			document.head.appendChild(style);
		}

		const buttons = document.querySelectorAll('.tab-btn');
		if (!buttons.length) return;

		buttons.forEach(btn => btn.addEventListener('click', this.createRipple.bind(this)));
	}
}

export default new TabNavigation();