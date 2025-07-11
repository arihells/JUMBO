class Register {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.signupForm = document.getElementById('signupForm');
		const phoneInput = document.getElementById('phone');

		if (!this.signupForm || !phoneInput) return;

		// Máscara para telefone
		phoneInput.addEventListener('input', function (e) {
			let value = e.target.value.replace(/\D/g, '');

			if (value.length <= 11) {
				value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
				if (value.length < 14) {
					value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
				}
			}

			e.target.value = value;
		});

		this.signupForm.addEventListener('submit', function (e) {
			e.preventDefault();

			this.clearErrors();

			const name = document.getElementById('name').value.trim();
			const email = document.getElementById('email').value.trim();
			const phone = document.getElementById('phone').value.trim();
			const terms = document.getElementById('terms').checked;

			let isValid = true;

			if (!name) {
				this.showError('nameError', 'Nome é obrigatório');
				isValid = false;
			} else if (name.length < 2) {
				this.showError('nameError', 'Nome deve ter pelo menos 2 caracteres');
				isValid = false;
			}

			if (!email) {
				this.showError('emailError', 'E-mail é obrigatório');
				isValid = false;
			} else if (!this.isValidEmail(email)) {
				this.showError('emailError', 'E-mail inválido');
				isValid = false;
			}

			if (!phone) {
				this.showError('phoneError', 'Telefone é obrigatório');
				isValid = false;
			} else if (!this.isValidPhone(phone)) {
				this.showError('phoneError', 'Telefone inválido');
				isValid = false;
			}

			if (!terms) {
				this.showError('termsError', 'Você deve aceitar os termos de uso');
				isValid = false;
			}

			if (isValid) {
				this.simulateSignup(name, email, phone);
			}
		}.bind(this));
	}

	simulateSignup(name, email, phone) {
		const submitBtn = this.signupForm.querySelector('button[type="submit"]');
		const originalText = submitBtn.textContent;
		submitBtn.textContent = 'Criando conta...';
		submitBtn.disabled = true;

		setTimeout(() => {
			alert(`Conta criada com sucesso!\nNome: ${name}\nE-mail: ${email}\nTelefone: ${phone}`);
			window.location.href = 'login.html';
		}, 2000);
	}

	showError(elementId, message) {
		const errorElement = document.getElementById(elementId);
		errorElement.textContent = message;
		errorElement.style.display = 'block';
	}

	clearErrors() {
		const errorElements = document.querySelectorAll('.error-message');
		errorElements.forEach((element) => {
			element.textContent = '';
			element.style.display = 'none';
		});
	}

	isValidEmail(email) {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	}

	isValidPhone(phone) {
		const phoneNumbers = phone.replace(/\D/g, '');
		return phoneNumbers.length >= 10 && phoneNumbers.length <= 11;
	}
}

export default new Register();
