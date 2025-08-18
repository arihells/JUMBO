class FormValidator {
	constructor(formId, rules, onSuccess) {
		this.form = document.getElementById(formId);
		if (!this.form) return;

		this.rules = rules;
		this.onSuccess = onSuccess;
		this.submitBtn = this.form.querySelector('button[type="submit"]');

		this.init();
		this.applyPhoneMask();
	}

	init() {
		Object.keys(this.rules).forEach((field) => {
			const input = this.form.querySelector(`[name="${field}"]`);
			const customSelect = this.form.querySelector(`.custom-select-contact[data-field="${field}"]`);

			// Validação em tempo real para inputs
			if (input) {
				input.addEventListener('input', () => this.validateField(field));
				input.addEventListener('blur', () => this.validateField(field));
			}

			// Validação para custom select
			if (customSelect) {
				const selectedDiv = customSelect.querySelector('.selected');
				const options = customSelect.querySelectorAll('.options div');

				options.forEach(option => {
					option.addEventListener('click', () => {
						selectedDiv.setAttribute('data-value', option.getAttribute('data-value'));
						selectedDiv.textContent = option.textContent;
						this.validateField(field); // valida ao escolher
					});
				});
			}
		});

		// Validação ao enviar o formulário
		this.form.addEventListener('submit', (e) => {
			e.preventDefault();
			this.validateAllFields();

			if (this.isFormValid()) {
				const formData = this.getFormData();
				if (this.onSuccess) this.onSuccess(formData, this.submitBtn);
			}
		});
	}

	validateField(field) {
		const input = this.form.querySelector(`[name="${field}"]`);
		const errorElement = document.getElementById(`${field}Error`);
		let isValid = true;
		let value;

		// Verifica custom select
		const customSelect = this.form.querySelector(`.custom-select-contact[data-field="${field}"]`);
		let selectedDiv = null;
		if (customSelect) {
			selectedDiv = customSelect.querySelector('.selected');
			value = selectedDiv ? selectedDiv.getAttribute('data-value') || '' : '';
		} else if (input) {
			value = input.type === 'checkbox' ? input.checked : input.value.trim();
		}

		for (const rule of this.rules[field]) {
			if (!rule.check(value)) {
				if (errorElement) {
					errorElement.textContent = rule.message;
					errorElement.style.display = 'block';
				}
				if (input) this.setInvalid(input);
				if (customSelect && selectedDiv) {
					customSelect.classList.remove('valid');
					customSelect.classList.add('invalid');
				}
				isValid = false;
				break;
			}
		}

		if (isValid) {
			if (errorElement) {
				errorElement.textContent = '';
				errorElement.style.display = 'none';
			}
			if (input) this.setValid(input);
			if (customSelect && selectedDiv) {
				customSelect.classList.remove('invalid');
				customSelect.classList.add('valid');
			}
		}

		return isValid;
	}

	validateAllFields() {
		Object.keys(this.rules).forEach((field) => this.validateField(field));
	}

	isFormValid() {
		return Object.keys(this.rules).every((field) => this.validateField(field));
	}

	getFormData() {
		const formData = {};
		Object.keys(this.rules).forEach((field) => {
			const input = this.form.querySelector(`[name="${field}"]`);
			const customSelect = this.form.querySelector(`.custom-select-contact[data-field="${field}"]`);
			if (input) {
				formData[field] = input.type === 'checkbox' ? input.checked : input.value.trim();
			} else if (customSelect) {
				const selectedDiv = customSelect.querySelector('.selected');
				formData[field] = selectedDiv ? selectedDiv.getAttribute('data-value') || '' : '';
			}
		});
		return formData;
	}

	setInvalid(input) {
		input.classList.remove('valid');
		input.classList.add('invalid');
	}

	setValid(input) {
		input.classList.remove('invalid');
		input.classList.add('valid');
	}

	// Aplica máscara de telefone
    applyPhoneMask() {
        const phoneInput = this.form.querySelector('#phone');
        if (!phoneInput) return;

        phoneInput.addEventListener('input', e => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 11) {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
                if (value.length < 14) {
                    value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
                }
            }
            e.target.value = value;
        });
    }
}

export default FormValidator;
