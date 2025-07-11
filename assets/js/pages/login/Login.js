class Login {
	constructor() {
		document.addEventListener('DOMContentLoaded', this.init.bind(this));
	}

	init() {
		const loginForm = document.getElementById('loginForm');

        if (!loginForm) return;
                
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Limpar mensagens de erro anteriores
            this.clearErrors();
            
            // Obter valores dos campos
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();
            
            // Validar campos
            let isValid = true;
            
            if (!email) {
                this.showError('emailError', 'E-mail é obrigatório');
                isValid = false;
            } else if (!this.isValidEmail(email)) {
                this.showError('emailError', 'E-mail inválido');
                isValid = false;
            }
            
            if (!password) {
                this.showError('passwordError', 'Senha é obrigatória');
                isValid = false;
            } else if (password.length < 6) {
                this.showError('passwordError', 'Senha deve ter pelo menos 6 caracteres');
                isValid = false;
            }
            
            if (isValid) {
                // Simular login (aqui você faria a requisição para o servidor)
                this.simulateLogin(email, password);
            }

             // Adicionar efeitos visuais aos campos
            const inputs = document.querySelectorAll('input');
            if (inputs) {
                inputs.forEach(input => {
                    input.addEventListener('focus', function() {
                        this.parentElement.classList.add('focused');
                    });
                    
                    input.addEventListener('blur', function() {
                        this.parentElement.classList.remove('focused');
                    });
                });
            }
        }.bind(this));
	}

	simulateLogin(email, password) {
        // Mostrar loading no botão
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Entrando...';
        submitBtn.disabled = true;
        
        // Simular delay de requisição
        setTimeout(() => {
            // Aqui você faria a validação real com o servidor
            // Por enquanto, vamos simular um login bem-sucedido
            
            if (email === 'admin@exemplo.com' && password === '123456') {
                alert('Login realizado com sucesso!');
                // Redirecionar para dashboard ou página principal
                // window.location.href = 'dashboard.html';
            } else {
                this.showError('passwordError', 'E-mail ou senha incorretos');
            }
            
            // Restaurar botão
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }
    
    showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            element.textContent = '';
            element.style.display = 'none';
        });
    }
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

export default new Login();