import $ from 'jquery';

class Footer {

	constructor() {


		$(document).ready(() => {

            // Aguarda o carregamento completo do DOM
            document.addEventListener("DOMContentLoaded", () => {
                // Animação suave para links internos
                const internalLinks = document.querySelectorAll('a[href^="#"]');

                internalLinks.forEach((link) => {
                    link.addEventListener("click", function (e) {
                        e.preventDefault()
                
                        const targetId = this.getAttribute("href").substring(1)
                        const targetElement = document.getElementById(targetId)
                
                        if (targetElement) {
                            targetElement.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                            })
                        }
                    })
                })
            
                // Efeito de hover nos links sociais
                const socialLinks = document.querySelectorAll(".social-link")
                socialLinks.forEach((link) => {
                    link.addEventListener("mouseenter", function () {
                        this.style.transform = "translateY(-3px) scale(1.1)"
                    })
                
                    link.addEventListener("mouseleave", function () {
                        this.style.transform = "translateY(0) scale(1)"
                    })
                })
            
                // Animação de entrada dos elementos do footer
                const observerOptions = {
                    threshold: 0.1,
                    rootMargin: "0px 0px -50px 0px",
                }
            
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.style.opacity = "1"
                            entry.target.style.transform = "translateY(0)"
                        }
                    })
                }, observerOptions)
            
                // Observa os elementos do footer para animação
                const footerElements = document.querySelectorAll(".footer-column, .contact-item")
                footerElements.forEach((element) => {
                    element.style.opacity = "0"
                    element.style.transform = "translateY(30px)"
                    element.style.transition = "opacity 0.6s ease, transform 0.6s ease"
                    observer.observe(element)
                })
            
                // Efeito parallax sutil no footer
                window.addEventListener("scroll", () => {
                    const scrolled = window.pageYOffset
                    const footer = document.querySelector(".footer")
                
                    if (footer) {
                        const rate = scrolled * -0.5
                        footer.style.transform = `translateY(${rate}px)`
                    }
                })
            
                // Lazy loading para ícones (se necessário)
                function lazyLoadIcons() {
                    const icons = document.querySelectorAll('.ico-footer')
                    icons.forEach((icon) => {
                        icon.style.opacity = "0"
                        icon.style.transition = "opacity 0.3s ease"
                
                        setTimeout(() => {
                        icon.style.opacity = "1"
                        }, Math.random() * 500)
                    })
                }
            
                // Inicializa o lazy loading dos ícones
                lazyLoadIcons()
            
                // Performance: debounce para eventos de scroll
                function debounce(func, wait) {
                    let timeout
                    return function executedFunction(...args) {
                        const later = () => {
                            clearTimeout(timeout)
                            func(...args)
                        }
                        clearTimeout(timeout)
                        timeout = setTimeout(later, wait)
                    }
                }
            
                // Aplica debounce ao scroll
                const debouncedScroll = debounce(() => {
                    // Lógica de scroll otimizada aqui
                    console.log("Scroll event debounced")
                }, 100)
            
                window.addEventListener("scroll", debouncedScroll)
            
                console.log("Footer script carregado com sucesso! 🚀")
            })
            
            // Adiciona tracking aos links do footer
            document.addEventListener("DOMContentLoaded", () => {
                const footerLinks = document.querySelectorAll(".footer-link, .social-link, .legal-link")
            
                footerLinks.forEach((link) => {
                    link.addEventListener("click", function () {
                        const linkText = this.textContent || this.getAttribute("aria-label") || "Unknown"
                        trackFooterInteraction("click", linkText)
                    })
                })
            })
            
		});
	}
}

export default new Footer ();