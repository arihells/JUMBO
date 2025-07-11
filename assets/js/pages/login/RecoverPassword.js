class RecoverPassword {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		const forgotPasswordForm = document.getElementById('forgotPasswordForm');
		const successMessage = document.getElementById('successMessage');

		if (!forgotPasswordForm || !successMessage) return;

		forgotPasswordForm.addEventListener('submit', (e) => {
			e.preventDefault();
			this.clearErrors();

			const email = document.getElementById('email').value.trim();
			let isValid = true;

			if (!email) {
				this.showError('emailError', 'E-mail é obrigatório');
				isValid = false;
			} else if (!this.isValidEmail(email)) {
				this.showError('emailError', 'E-mail inválido');
				isValid = false;
			}

			if (isValid) {
				this.simulateForgotPassword(email, forgotPasswordForm, successMessage);
			}
		});

		this.initInputFocusEffects();
	}

	simulateForgotPassword(email, form, messageContainer) {
		const submitBtn = form.querySelector('button[type="submit"]');
		const originalText = submitBtn.textContent;

		submitBtn.textContent = 'Enviando...';
		submitBtn.disabled = true;

		setTimeout(() => {
			form.style.display = 'none';
			messageContainer.style.display = 'block';
			messageContainer.style.opacity = '0';
			messageContainer.style.transform = 'translateY(20px)';

			setTimeout(() => {
				messageContainer.style.transition = 'all 0.5s ease';
				messageContainer.style.opacity = '1';
				messageContainer.style.transform = 'translateY(0)';
			}, 100);
		}, 1500);
	}

	showError(elementId, message) {
		const el = document.getElementById(elementId);
		if (el) {
			el.textContent = message;
			el.style.display = 'block';
		}
	}

	clearErrors() {
		document.querySelectorAll('.error-message').forEach(el => {
			el.textContent = '';
			el.style.display = 'none';
		});
	}

	isValidEmail(email) {
		const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return regex.test(email);
	}

	initInputFocusEffects() {
		document.querySelectorAll('input').forEach(input => {
			input.addEventListener('focus', () => {
				input.parentElement.classList.add('focused');
			});
			input.addEventListener('blur', () => {
				input.parentElement.classList.remove('focused');
			});
		});
	}
}

export default new RecoverPassword();