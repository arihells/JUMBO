document.addEventListener('DOMContentLoaded', function() {
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    const successMessage = document.getElementById('successMessage');
    
    forgotPasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Limpar mensagens de erro anteriores
        clearErrors();
        
        // Obter valor do campo
        const email = document.getElementById('email').value.trim();
        
        // Validar campo
        let isValid = true;
        
        if (!email) {
            showError('emailError', 'E-mail é obrigatório');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'E-mail inválido');
            isValid = false;
        }
        
        if (isValid) {
            // Simular envio de e-mail
            simulateForgotPassword(email);
        }
    });
    
    function simulateForgotPassword(email) {
        // Mostrar loading no botão
        const submitBtn = forgotPasswordForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        // Simular delay de requisição
        setTimeout(() => {
            // Aqui você faria o envio real do e-mail
            
            // Esconder formulário e mostrar mensagem de sucesso
            forgotPasswordForm.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Adicionar animação de entrada
            successMessage.style.opacity = '0';
            successMessage.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                successMessage.style.transition = 'all 0.5s ease';
                successMessage.style.opacity = '1';
                successMessage.style.transform = 'translateY(0)';
            }, 100);
            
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