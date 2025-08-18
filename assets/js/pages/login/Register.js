import FormValidator from '../../util/FormValidator.js';
import { showAlert } from '../../util/Alert.js';
import { setLoadingState } from '../../util/Loading.js';
import { customReset } from '../../util/FormCustomReset.js';

class Register {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.form = document.getElementById('signupForm');
		if (!this.form) return;

		this.submitBtn = this.form.querySelector('.submit-btn');

		new FormValidator(
			'signupForm', 
			{
				name: [
					{ check: (v) => v !== '', message: 'Nome é obrigatório' },
					{ check: (v) => v.length >= 2, message: 'Nome deve ter pelo menos 2 caracteres' }
				],
				email: [
					{ check: (v) => v !== '', message: 'E-mail é obrigatório' },
					{ check: (v) => this.isValidEmail(v), message: 'E-mail inválido' }
				],
				phone: [
					{ check: (v) => v !== '', message: 'Telefone é obrigatório' }
				],
				terms: [
					{ check: (v) => v === true, message: 'Você deve aceitar os termos de uso' }
				]
			}, 
			this.submitForm.bind(this)
		);

		customReset(this.form);
	}

	// Verifica email válido
	isValidEmail(email) {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	}
	
	async submitForm({ name, email, phone }, submitBtn) {
		const originalText = submitBtn.textContent;
		setLoadingState(true, this.form, submitBtn, 'Criando conta...');
		try {
			await this.simulateApiCall();
			showAlert(
				`Conta criada com sucesso!\nNome: ${name}\nE-mail: ${email}\nTelefone: ${phone}`,
				'success',
				4000
			);
			this.form.reset();
			window.location.href = 'login';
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

export default new Register();
