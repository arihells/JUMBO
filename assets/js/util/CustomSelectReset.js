export function customSelectReset(elementForm) {
    elementForm.addEventListener('reset', () => {
        const customSelects = elementForm.querySelectorAll('.custom-select-contact');
        customSelects.forEach(customSelect => {
            const selectedDiv = customSelect.querySelector('.selected');
            const optionsContainer = customSelect.querySelector('.options');
            const options = optionsContainer ? optionsContainer.querySelectorAll('div') : [];
    
            if (selectedDiv && options.length > 0) {
                const firstOption = options[0];
                selectedDiv.dataset.value = firstOption.dataset.value;
                selectedDiv.textContent = firstOption.textContent;
            }
        });
    });
}
