
const backgroundEffect = () => {
    // Configurações das partículas
    const particleConfig = {
        count: 50,
        speed: {
            min: 1,
            max: 3
        },
        size: {
            small: 2,
            medium: 4,
            large: 6
        }
    };

    // Classe para gerenciar partículas
    class ParticleSystem {
        constructor() {
            this.particles = [];
            this.container = document.getElementById('particles');
            this.init();
        }

        init() {
            this.createParticles();
            this.animate();
        }

        createParticles() {
            for (let i = 0; i < particleConfig.count; i++) {
                this.createParticle();
            }
        }

        createParticle() {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Tamanho aleatório
            const sizeType = Math.random();
            if (sizeType < 0.6) {
                particle.classList.add('small');
            } else if (sizeType < 0.9) {
                particle.classList.add('medium');
            } else {
                particle.classList.add('large');
            }

            // Posição inicial aleatória
            const startX = Math.random() * window.innerWidth;
            const startY = window.innerHeight + 50;
            
            particle.style.left = startX + 'px';
            particle.style.top = startY + 'px';

            // Velocidade aleatória
            const speed = Math.random() * (particleConfig.speed.max - particleConfig.speed.min) + particleConfig.speed.min;
            
            // Direção aleatória
            const angle = Math.random() * Math.PI * 2;
            const velocityX = Math.cos(angle) * speed * 0.5;
            const velocityY = -Math.abs(Math.sin(angle)) * speed;

            // Armazenar propriedades da partícula
            particle.velocityX = velocityX;
            particle.velocityY = velocityY;
            particle.life = 1;
            particle.decay = Math.random() * 0.02 + 0.005;

            this.container.appendChild(particle);
            this.particles.push(particle);
        }

        updateParticles() {
            this.particles.forEach((particle, index) => {
                // Atualizar posição
                const currentX = parseFloat(particle.style.left);
                const currentY = parseFloat(particle.style.top);
                
                particle.style.left = (currentX + particle.velocityX) + 'px';
                particle.style.top = (currentY + particle.velocityY) + 'px';

                // Atualizar opacidade
                particle.life -= particle.decay;
                particle.style.opacity = particle.life;

                // Remover partícula se saiu da tela ou morreu
                if (particle.life <= 0 || currentY < -50 || currentX < -50 || currentX > window.innerWidth + 50) {
                    particle.remove();
                    this.particles.splice(index, 1);
                    this.createParticle(); // Criar nova partícula
                }
            });
        }

        animate() {
            this.updateParticles();
            requestAnimationFrame(() => this.animate());
        }
    }

    // Classe para efeito de cursor
    class CursorEffect {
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

            document.addEventListener('mouseenter', () => {
                if (this.cursor) {
                    this.cursor.style.opacity = '1';
                }
            });

            document.addEventListener('mouseleave', () => {
                if (this.cursor) {
                    this.cursor.style.opacity = '0';
                }
            });
        }
    }

    // Classe para interatividade com formas
    class ShapeInteraction {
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

    // Classe para efeitos de scroll
    class ScrollEffects {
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

    // Função para redimensionamento responsivo
    function handleResize() {
        // Recriar partículas se necessário
        if (window.innerWidth < 768) {
            particleConfig.count = 30;
        } else {
            particleConfig.count = 50;
        }
    }

    // Função de inicialização
    function init() {
        // Aguardar carregamento completo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startApp);
        } else {
            startApp();
        }
    }

    function startApp() {
        // Inicializar sistemas
        new ParticleSystem();
        new CursorEffect();
        new ShapeInteraction();
        new ScrollEffects();

        // Event listeners
        window.addEventListener('resize', handleResize);
        
        // Animação do botão CTA
        /*const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', (e) => {
                // Efeito de ripple
                const ripple = document.createElement('span');
                const rect = ctaButton.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                `;
                
                ctaButton.style.position = 'relative';
                ctaButton.style.overflow = 'hidden';
                ctaButton.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        }*/

        // Adicionar animação de ripple CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Inicializar aplicação
    init();
}

export default backgroundEffect;