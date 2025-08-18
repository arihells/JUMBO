import CustomSelect from '../../util/CustomSelect.js';
import { showAlert } from '../../util/Alert.js';
import FormValidator from '../../util/FormValidator.js';
import { setLoadingState } from '../../util/Loading.js';
import { customSelectReset } from '../../util/CustomSelectReset.js';

class ContactForm {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.form = document.getElementById('contactForm');
		if (!this.form) return;

		this.submitBtn = this.form.querySelector('.submit-btn');

		new FormValidator(
			'contactForm',
			{
				reason: [
					{ check: (v) => v !== '', message: 'Selecione o motivo do contato' }
				],
				name: [
					{ check: (v) => v !== '', message: 'Nome completo é obrigatório' },
					{ check: (v) => v.length >= 2, message: 'Digite um nome válido' }
				],
				subject: [
					{ check: (v) => v !== '', message: 'Assunto é obrigatório' }
				],
				email: [
					{ check: (v) => v !== '', message: 'E-mail é obrigatório' },
					{ check: (v) => this.isValidEmail(v), message: 'E-mail inválido' }
				],
				message: [
					{ check: (v) => v !== '', message: 'Mensagem é obrigatória' },
					{ check: (v) => v.length >= 10, message: 'Mensagem deve ter pelo menos 10 caracteres' }
				]
			},
			this.submitForm.bind(this)
		);

		new CustomSelect('.contact-form');
		customSelectReset(this.form);

		this.initContactLinks();
	}

	isValidEmail(email) {
		const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return regex.test(email);
	}

	async submitForm(formData, submitBtn) {
		const originalText = submitBtn.textContent;
		setLoadingState(true, this.form, submitBtn, 'Enviando...');
		try {
			await this.simulateApiCall();
			showAlert(
				`Mensagem enviada com sucesso! Entraremos em contato em breve.`,
				'success',
				4000
			);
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

	initContactLinks() {
		const emailLink = document.querySelector('.email');
		const whatsappLink = document.querySelector('.whatsapp');

		if (emailLink) {
			emailLink.addEventListener('click', (e) => {
				e.preventDefault();
				window.location.href = `mailto:${emailLink.textContent}`;
			});
		}

		if (whatsappLink) {
			whatsappLink.addEventListener('click', (e) => {
				e.preventDefault();
				const phone = whatsappLink.textContent.replace(/\s/g, '');
				window.open(`https://wa.me/55${phone}`, '_blank');
			});
		}
	}
}

export default new ContactForm();
