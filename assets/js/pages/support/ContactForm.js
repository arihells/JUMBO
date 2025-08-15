import CustomSelect from '../../util/CustomSelect.js';
import { showAlert } from '../../util/Alert.js';
import { isValidEmail } from '../../util/ValidForm.js';

class ContactForm {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		this.form = document.getElementById("contactForm");
		if (!this.form) return;

		this.submitBtn = this.form.querySelector(".submit-btn");

		this.form.addEventListener("submit", this.handleSubmit.bind(this));
		this.addInputValidation();
		this.addSelectCustomization();
		this.initContactLinks();
        new CustomSelect('.contact-form');
	}

	handleSubmit(e) {
		e.preventDefault();

		if (this.validateForm()) {
			this.submitForm();
		}
	}

	validateForm() {
		const formData = new FormData(this.form);
		let isValid = true;

		this.clearValidationStates();

		const requiredFields = ["fullName", "subject", "email", "message"];

		requiredFields.forEach((fieldName) => {
			const field = this.form.querySelector(`[name="${fieldName}"]`);
			const value = formData.get(fieldName);

			if (!value || value.trim() === "") {
				this.setFieldError(field);
				isValid = false;
			} else {
				this.setFieldSuccess(field);
			}
		});

		const emailField = this.form.querySelector('[name="email"]');
		const emailValue = formData.get("email");
		if (emailValue && !isValidEmail(emailValue)) {
			this.setFieldError(emailField);
			isValid = false;
		}

		return isValid;
	}

	setFieldError(field) {
		const formGroup = field.closest(".form-group");
		formGroup.classList.remove("success");
		formGroup.classList.add("error");
	}

	setFieldSuccess(field) {
		const formGroup = field.closest(".form-group");
		formGroup.classList.remove("error");
		formGroup.classList.add("success");
	}

	clearValidationStates() {
		const formGroups = this.form.querySelectorAll(".form-group");
		formGroups.forEach((group) => {
			group.classList.remove("error", "success");
		});
	}

	async submitForm() {
		this.setLoadingState(true);

		try {
			await this.simulateApiCall();
			showAlert(`Mensagem enviada com sucesso! Entraremos em contato em breve.`, 'success', 4000);
			this.form.reset();
			this.clearValidationStates();
		} catch (error) {
			showAlert(`Erro ao enviar mensagem. Tente novamente.`, 'error', 4000);
		} finally {
			this.setLoadingState(false);
		}
	}

	simulateApiCall() {
		return new Promise((resolve) => {
			setTimeout(resolve, 2000);
		});
	}

	setLoadingState(isLoading) {
		if (isLoading) {
			this.submitBtn.disabled = true;
			this.form.classList.add("loading");
		} else {
			this.submitBtn.disabled = false;
			this.form.classList.remove("loading");
		}
	}

	addInputValidation() {
		const inputs = this.form.querySelectorAll("input, textarea");

		inputs.forEach((input) => {
			input.addEventListener("blur", () => {
				if (input.value.trim() !== "") {
					this.setFieldSuccess(input);
				} else if (input.hasAttribute("required")) {
					this.setFieldError(input);
				}
			});

			input.addEventListener("input", () => {
				const formGroup = input.closest(".form-group");
				if (formGroup.classList.contains("error") && input.value.trim() !== "") {
					this.setFieldSuccess(input);
				}
			});
		});
	}

	addSelectCustomization() {
		const select = this.form.querySelector(".custom-select-contact");

		select.addEventListener("change", () => {
            let selected = select.querySelector(".selected");
			if (selected.value) {
				this.setFieldSuccess(select);
			}
		});
	}

    initContactLinks() {
		const emailLink = document.querySelector(".email");
		const whatsappLink = document.querySelector(".whatsapp");

		if (emailLink) {
			emailLink.addEventListener("click", (e) => {
				e.preventDefault();
				window.location.href = `mailto:${emailLink.textContent}`;
			});
		}

		if (whatsappLink) {
			whatsappLink.addEventListener("click", (e) => {
				e.preventDefault();
				const phone = whatsappLink.textContent.replace(/\s/g, "");
				window.open(`https://wa.me/55${phone}`, "_blank");
			});
		}
	}
}

// Instancia a classe
export default new ContactForm();
