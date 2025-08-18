import FormValidator from '../../util/FormValidator.js';
import { showAlert } from '../../util/Alert.js';
import { setLoadingState } from '../../util/Loading.js';
import { customReset } from '../../util/FormCustomReset.js';

class Login {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
        this.form = document.getElementById('loginForm');
		if (!this.form) return;

		this.submitBtn = this.form.querySelector('.submit-btn');

		new FormValidator(
			'loginForm',
			{
				email: [
					{ check: (v) => v !== '', message: 'E-mail é obrigatório' },
					{ check: (v) => this.isValidEmail(v), message: 'E-mail inválido' }
				],
				password: [
					{ check: (v) => v !== '', message: 'Senha é obrigatória' },
					{ check: (v) => v.length >= 6, message: 'Senha deve ter pelo menos 6 caracteres' }
				]
			},
			this.submitForm.bind(this)
		);

		customReset(this.form);
	}

    isValidEmail(email) {
		const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return regex.test(email);
	}

    async submitForm({ email, password }, submitBtn) {
        const originalText = submitBtn.textContent;
		setLoadingState(true, this.form, submitBtn, 'Entrando...');
		try {
			await this.simulateApiCall();
			if (email === 'admin@exemplo.com' && password === '123456') {
				alert('Login realizado com sucesso!');
				// window.location.href = 'dashboard.html';
			} else {
				const passwordError = document.getElementById('passwordError');
				passwordError.textContent = 'E-mail ou senha incorretos';
				passwordError.style.display = 'block';
			}
		} catch (error) {
			showAlert(`Erro ao fazer login. Tente novamente.`, 'error', 4000);
		} finally {
		    setLoadingState(false, this.form, submitBtn, originalText);
		}
	}

	simulateApiCall() {
		return new Promise((resolve) => setTimeout(resolve, 2000));
	}
}

export default new Login();
