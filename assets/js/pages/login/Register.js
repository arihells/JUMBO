import $ from 'jquery';

$(document).ready(() => {
    const signupForm = document.getElementById('signupForm');
    const phoneInput = document.getElementById('phone');
    
    // Máscara para telefone
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            if (value.length < 14) {
                value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
            }
        }
        
        e.target.value = value;
    });
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Limpar mensagens de erro anteriores
        clearErrors();
        
        // Obter valores dos campos
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const terms = document.getElementById('terms').checked;
        
        // Validar campos
        let isValid = true;
        
        if (!name) {
            showError('nameError', 'Nome é obrigatório');
            isValid = false;
        } else if (name.length < 2) {
            showError('nameError', 'Nome deve ter pelo menos 2 caracteres');
            isValid = false;
        }
        
        if (!email) {
            showError('emailError', 'E-mail é obrigatório');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'E-mail inválido');
            isValid = false;
        }
        
        if (!phone) {
            showError('phoneError', 'Telefone é obrigatório');
            isValid = false;
        } else if (!isValidPhone(phone)) {
            showError('phoneError', 'Telefone inválido');
            isValid = false;
        }
        
        if (!terms) {
            showError('termsError', 'Você deve aceitar os termos de uso');
            isValid = false;
        }
        
        if (isValid) {
            // Simular cadastro
            simulateSignup(name, email, phone);
        }
    });
    
    function simulateSignup(name, email, phone) {
        // Mostrar loading no botão
        const submitBtn = signupForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Criando conta...';
        submitBtn.disabled = true;
        
        // Simular delay de requisição
        setTimeout(() => {
            // Aqui você faria o cadastro real no servidor
            alert(`Conta criada com sucesso!\nNome: ${name}\nE-mail: ${email}\nTelefone: ${phone}`);
            
            // Redirecionar para login
            window.location.href = 'login.html';
        }, 2000);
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
    
    function isValidPhone(phone) {
        const phoneNumbers = phone.replace(/\D/g, '');
        return phoneNumbers.length >= 10 && phoneNumbers.length <= 11;
    }
});