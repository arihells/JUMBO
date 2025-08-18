export function customReset(elementForm) {
    elementForm.addEventListener('reset', () => {
        const customSelects = elementForm.querySelectorAll('.custom-select-contact');
        const inputs = elementForm.querySelectorAll('input, textarea');

        if(customSelects){
            customSelects.forEach(customSelect => {
                const selectedDiv = customSelect.querySelector('.selected');
                const optionsContainer = customSelect.querySelector('.options');
                const options = optionsContainer ? optionsContainer.querySelectorAll('div') : [];
        
                if (selectedDiv && options.length > 0) {
                    const firstOption = options[0];
                    selectedDiv.dataset.value = firstOption.dataset.value;
                    selectedDiv.textContent = firstOption.textContent;
                    customSelect.classList.remove('valid');
                }
            });
        }

        if(inputs){
            inputs.forEach(input => {
                input.classList.remove('valid');
            });
        }
    });
}
