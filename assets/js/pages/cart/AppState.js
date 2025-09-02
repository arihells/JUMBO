export const appState = {
    cart: JSON.parse(localStorage.getItem('cart')) || [], // Recupera carrinho salvo
    weightLimit: 5
};

// Função para salvar sempre que atualizar o estado
export function saveCart() {
    localStorage.setItem('cart', JSON.stringify(appState.cart));
}
