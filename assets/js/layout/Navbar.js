import $ from 'jquery';

class Navbar {

	constructor() {


		$(document).ready(() => {

            // Menu Mobile Toggle
			const navToggle = document.getElementById('nav-toggle');
			const navMenu = document.getElementById('nav-menu');
			const navLinks = document.querySelectorAll('.nav-link');
			const navButton = document.querySelectorAll('.nav-cta');
			const header = document.querySelector('.header');
			const navFreeShipping = document.querySelector('.nav-free-shipping');

			// Toggle Mobile Menu
			navToggle.addEventListener('click', () => {
				navMenu.classList.toggle('active');
				navToggle.classList.toggle('active');
				
				// Prevent body scroll when menu is open
				document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
			});

			// Close mobile menu when clicking on a link
			navLinks.forEach(link => {
				link.addEventListener('click', () => {
					navMenu.classList.remove('active');
					navToggle.classList.remove('active');
					document.body.style.overflow = 'auto';
				});
			});

			// Close mobile menu when clicking on a buttons
			navButton.forEach(link => {
				link.addEventListener('click', () => {
					navMenu.classList.remove('active');
					navToggle.classList.remove('active');
					document.body.style.overflow = 'auto';
				});
			});

			// Close mobile menu when clicking outside
			document.addEventListener('click', (e) => {
				if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
					navMenu.classList.remove('active');
					navToggle.classList.remove('active');
					document.body.style.overflow = 'auto';
				}
			});
			
			// Scrolled class for glass effect
			header.classList.add('scrolled');

			// Header Scroll Effect
			let lastScrollTop = 0;
			const scrollThreshold = 100;

			window.addEventListener('scroll', () => {
				const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

				// Add scrolled class for glass effect
				if (scrollTop > 100) {
					//navFreeShipping.classList.add('hidden-free-shipping');
					navFreeShipping.style.transform = 'translateY(-100%)';
					header.style.transform = 'translateY(-100%)';
				} else {
					//navFreeShipping.classList.remove('hidden-free-shipping');
					navFreeShipping.style.transform = 'translateY(0)';
					header.style.transform = 'translateY(0)';
				}
				
				// Hide/show header on scroll (optional)
				if (scrollTop > scrollThreshold) {
					if (scrollTop > lastScrollTop && !navMenu.classList.contains('active')) {
						// Scrolling down - hide header
						header.style.transform = 'translateY(-100%)';
					} else {
						// Scrolling up - show header
						header.style.transform = 'translateY(-28%)';

						if (window.innerWidth < 430) {
							header.style.transform = 'translateY(-38%)';
						}

						if (window.innerWidth < 250) {
							header.style.transform = 'translateY(-44%)';
						}
					}
				}
				
				lastScrollTop = scrollTop;
			});

			// Smooth Scrolling for Anchor Links
			document.querySelectorAll('a[href^="#"]').forEach(anchor => {
				anchor.addEventListener('click', function (e) {
					e.preventDefault();
					const target = document.querySelector(this.getAttribute('href'));
					
					if (target) {
						const headerHeight = header.offsetHeight;
						const targetPosition = target.offsetTop - headerHeight;
						
						window.scrollTo({
							top: targetPosition,
							behavior: 'smooth'
						});
					}
				});
			});

			// Active Link Highlighting
			const sections = document.querySelectorAll('.section');
			const menuLinks = document.querySelectorAll('.nav-link[href^="#"]');

			function highlightActiveLink() {
				const scrollPos = window.scrollY + header.offsetHeight + 50;
				
				sections.forEach((section, index) => {
					const sectionTop = section.offsetTop;
					const sectionHeight = section.offsetHeight;
					const sectionId = section.getAttribute('id');
					
					if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
						// Remove active class from all links
						menuLinks.forEach(link => link.classList.remove('active'));
						
						// Add active class to current section link
						const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
						if (activeLink) {
							activeLink.classList.add('active');
						}
					}
				});
			}

			// Throttle scroll event for better performance
			let ticking = false;
			function updateActiveLink() {
				if (!ticking) {
					requestAnimationFrame(() => {
						highlightActiveLink();
						ticking = false;
					});
					ticking = true;
				}
			}

			window.addEventListener('scroll', updateActiveLink);

			// Dropdown Menu Functionality
			const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

			dropdownToggles.forEach(toggle => {
				const dropdown = toggle.closest('.dropdown');
				const dropdownMenu = dropdown.querySelector('.dropdown-menu');
				const dropdownArrow = toggle.querySelector('.dropdown-arrow');
				
				// Handle hover for desktop
				dropdown.addEventListener('mouseenter', () => {
					if (window.innerWidth > 992) {
						dropdownMenu.style.display = 'block';
					}
				});
				
				dropdown.addEventListener('mouseleave', () => {
					if (window.innerWidth > 992) {
						dropdownMenu.style.display = 'none';
					}
				});
				
				// Handle click for mobile
				toggle.addEventListener('click', (e) => {
					if (window.innerWidth <= 992) {
						e.preventDefault();
						const isOpen = dropdownMenu.style.display === 'block';
						dropdownMenu.style.display = isOpen ? 'none' : 'block';
						dropdownArrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
					}
				});
			});

			// Keyboard Navigation
			document.addEventListener('keydown', (e) => {
				// Close mobile menu with Escape key
				if (e.key === 'Escape' && navMenu.classList.contains('active')) {
					navMenu.classList.remove('active');
					navToggle.classList.remove('active');
					document.body.style.overflow = 'auto';
				}
				
				// Focus management for accessibility
				if (e.key === 'Tab') {
					const focusableElements = header.querySelectorAll(
						'a, button, [tabindex]:not([tabindex="-1"])'
					);
					const firstElement = focusableElements[0];
					const lastElement = focusableElements[focusableElements.length - 1];
					
					if (e.shiftKey && document.activeElement === firstElement) {
						e.preventDefault();
						lastElement.focus();
					} else if (!e.shiftKey && document.activeElement === lastElement) {
						e.preventDefault();
						firstElement.focus();
					}
				}
			});

			// Resize Handler
			window.addEventListener('resize', () => {
				// Close mobile menu on resize to desktop
				if (window.innerWidth > 992) {
					navMenu.classList.remove('active');
					navToggle.classList.remove('active');
					document.body.style.overflow = 'auto';
					
					// Reset dropdown menus
					document.querySelectorAll('.dropdown-menu').forEach(menu => {
						menu.style.display = '';
					});
				}
			});

			// Loading Animation
			window.addEventListener('load', () => {
				document.body.classList.add('loaded');
				
				// Animate menu items on load
				const menuItems = document.querySelectorAll('.nav-item');
				menuItems.forEach((item, index) => {
					setTimeout(() => {
						item.style.opacity = '1';
						item.style.transform = 'translateY(0)';
					}, index * 100);
				});
			});

			// Initialize
			document.addEventListener('DOMContentLoaded', () => {
				// Set initial active link
				highlightActiveLink();
				
				// Add loading class to body
				document.body.classList.add('loading');
				
				// Initialize menu items animation
				const menuItems = document.querySelectorAll('.nav-item');
				menuItems.forEach(item => {
					item.style.opacity = '0';
					item.style.transform = 'translateY(-20px)';
					item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
				});
			});

			// Performance optimization: Debounce scroll events
			function debounce(func, wait) {
				let timeout;
				return function executedFunction(...args) {
					const later = () => {
						clearTimeout(timeout);
						func(...args);
					};
					clearTimeout(timeout);
					timeout = setTimeout(later, wait);
				};
			}

			// Apply debounce to scroll-heavy functions
			const debouncedScrollHandler = debounce(() => {
				highlightActiveLink();
			}, 10);

			// Replace the direct scroll listener with debounced version for better performance
			window.removeEventListener('scroll', updateActiveLink);
			window.addEventListener('scroll', debouncedScrollHandler);
		});
	}
}

export default new Navbar ();