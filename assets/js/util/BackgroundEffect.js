class BackgroundEffect {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.particleConfig = {
			count: 50,
			speed: { min: 1, max: 3 },
			size: { small: 2, medium: 4, large: 6 }
		};

		this.handleResize();
		this.startApp();

		window.addEventListener('resize', this.handleResize.bind(this));
	}

	startApp() {
		new this.ParticleSystem(this.particleConfig);
		new this.CursorEffect();
		new this.ShapeInteraction();
		new this.ScrollEffects();
	}

	handleResize() {
		if (window.innerWidth < 768) {
			this.particleConfig.count = 30;
		} else {
			this.particleConfig.count = 50;
		}
	}

	// Particle System
	ParticleSystem = class {
		constructor(config) {
			this.config = config;
			this.particles = [];
			this.container = document.getElementById('particles');
			this.init();
		}

		init() {
			this.createParticles();
			this.animate();
		}

		createParticles() {
			for (let i = 0; i < this.config.count; i++) {
				this.createParticle();
			}
		}

		createParticle() {
			const particle = document.createElement('div');
			particle.className = 'particle';

			const sizeType = Math.random();
			if (sizeType < 0.6) particle.classList.add('small');
			else if (sizeType < 0.9) particle.classList.add('medium');
			else particle.classList.add('large');

			const startX = Math.random() * window.innerWidth;
			const startY = window.innerHeight + 50;
			particle.style.left = startX + 'px';
			particle.style.top = startY + 'px';

			const speed = Math.random() * (this.config.speed.max - this.config.speed.min) + this.config.speed.min;
			const angle = Math.random() * Math.PI * 2;
			const velocityX = Math.cos(angle) * speed * 0.5;
			const velocityY = -Math.abs(Math.sin(angle)) * speed;

			particle.velocityX = velocityX;
			particle.velocityY = velocityY;
			particle.life = 1;
			particle.decay = Math.random() * 0.02 + 0.005;

			this.container.appendChild(particle);
			this.particles.push(particle);
		}

		updateParticles() {
			this.particles.forEach((particle, index) => {
				const currentX = parseFloat(particle.style.left);
				const currentY = parseFloat(particle.style.top);

				particle.style.left = (currentX + particle.velocityX) + 'px';
				particle.style.top = (currentY + particle.velocityY) + 'px';

				particle.life -= particle.decay;
				particle.style.opacity = particle.life;

				if (particle.life <= 0 || currentY < -50 || currentX < -50 || currentX > window.innerWidth + 50) {
					particle.remove();
					this.particles.splice(index, 1);
					this.createParticle();
				}
			});
		}

		animate() {
			this.updateParticles();
			requestAnimationFrame(() => this.animate());
		}
	}

	// Cursor Effect
	CursorEffect = class {
		constructor() {
			this.cursor = null;
			this.init();
		}

		init() {
			this.createCursor();
			this.bindEvents();
		}

		createCursor() {
			this.cursor = document.createElement('div');
			this.cursor.className = 'cursor-glow';
			document.body.appendChild(this.cursor);
		}

		bindEvents() {
			document.addEventListener('mousemove', (e) => {
				if (this.cursor) {
					this.cursor.style.left = (e.clientX - 10) + 'px';
					this.cursor.style.top = (e.clientY - 10) + 'px';
				}
			});
			document.addEventListener('mouseenter', () => this.cursor && (this.cursor.style.opacity = '1'));
			document.addEventListener('mouseleave', () => this.cursor && (this.cursor.style.opacity = '0'));
		}
	}

	// Shape Interaction
	ShapeInteraction = class {
		constructor() {
			this.shapes = document.querySelectorAll('.shape');
			this.init();
		}

		init() {
			this.bindEvents();
		}

		bindEvents() {
			document.addEventListener('mousemove', (e) => {
				const mouseX = e.clientX / window.innerWidth;
				const mouseY = e.clientY / window.innerHeight;

				this.shapes.forEach((shape, index) => {
					const speed = (index + 1) * 0.5;
					const x = (mouseX - 0.5) * speed;
					const y = (mouseY - 0.5) * speed;
					shape.style.transform = `translate(${x}px, ${y}px) rotate(${x * 2}deg)`;
				});
			});
		}
	}

	// Scroll Effects
	ScrollEffects = class {
		constructor() {
			this.init();
		}

		init() {
			this.bindEvents();
		}

		bindEvents() {
			window.addEventListener('scroll', () => {
				const scrolled = window.pageYOffset;
				const parallax = scrolled * 0.5;

				const gradient = document.querySelector('.animated-gradient');
				if (gradient) {
					gradient.style.transform = `translateY(${parallax}px)`;
				}

				const shapes = document.querySelectorAll('.shape');
				shapes.forEach((shape, index) => {
					const speed = (index + 1) * 0.2;
					shape.style.transform += ` translateY(${scrolled * speed}px)`;
				});
			});
		}
	}
}

export default BackgroundEffect;