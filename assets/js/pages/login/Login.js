document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Limpar mensagens de erro anteriores
        clearErrors();
        
        // Obter valores dos campos
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        
        // Validar campos
        let isValid = true;
        
        if (!email) {
            showError('emailError', 'E-mail é obrigatório');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'E-mail inválido');
            isValid = false;
        }
        
        if (!password) {
            showError('passwordError', 'Senha é obrigatória');
            isValid = false;
        } else if (password.length < 6) {
            showError('passwordError', 'Senha deve ter pelo menos 6 caracteres');
            isValid = false;
        }
        
        if (isValid) {
            // Simular login (aqui você faria a requisição para o servidor)
            simulateLogin(email, password);
        }
    });
    
    function simulateLogin(email, password) {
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
                showError('passwordError', 'E-mail ou senha incorretos');
            }
            
            // Restaurar botão
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }
    
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            element.textContent = '';
            element.style.display = 'none';
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Adicionar efeitos visuais aos campos
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
});