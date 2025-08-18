export function setLoadingState(
    isLoading, 
    formElement, 
    submitBtn,
    message
) {
    if (isLoading) {
        submitBtn.textContent = message;
        submitBtn.disabled = true;
        formElement.classList.add('loading');
    } else {
        submitBtn.textContent = message;
        submitBtn.disabled = false;
        formElement.classList.remove('loading');
    }
}