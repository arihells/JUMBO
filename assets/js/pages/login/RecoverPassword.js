import FormValidator from '../../util/FormValidator.js';
import { showAlert } from '../../util/Alert.js';
import { setLoadingState } from '../../util/Loading.js';
import { customReset } from '../../util/FormCustomReset.js';

class RecoverPassword {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.form = document.getElementById('forgotPasswordForm');
		this.successMessage = document.getElementById('successMessage');
		this.authHeader = document.getElementById('authHeader');

		if (!this.form || !this.successMessage || !this.authHeader) return;

		this.submitBtn = this.form.querySelector('.submit-btn');

		new FormValidator(
			'forgotPasswordForm',
			{
				email: [
					{ check: (v) => v !== '', message: 'E-mail é obrigatório' },
					{ check: (v) => this.isValidEmail(v), message: 'E-mail inválido' }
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

	async submitForm({ name, email, phone }, submitBtn) {
		const originalText = submitBtn.textContent;
		setLoadingState(true, this.form, submitBtn, 'Enviando...');
		try {
			await this.simulateApiCall();
			
			this.form.style.display = 'none';
			this.authHeader.style.display = 'none';
			this.successMessage.style.display = 'block';
			this.successMessage.style.opacity = '0';
			this.successMessage.style.transform = 'translateY(20px)';

			setTimeout(() => {
				this.successMessage.style.transition = 'all 0.5s ease';
				this.successMessage.style.opacity = '1';
				this.successMessage.style.transform = 'translateY(0)';
			}, 100);

			this.form.reset();
		} catch (error) {
			showAlert(`Erro ao enviar mensagem. Tente novamente.`, 'error', 4000);
		} finally {
			setLoadingState(false, this.form, submitBtn, originalText);
		}
	}

	simulateApiCall() {
		return new Promise((resolve) => setTimeout(resolve, 2000));
	}
}

export default new RecoverPassword();
