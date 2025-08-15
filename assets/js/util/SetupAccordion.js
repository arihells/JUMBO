const SetupAccordion = (tag) => {
    const accordion = document.querySelector(tag);
    if (!accordion) return;

    const accordionHeaders = accordion.querySelectorAll('.accordion-header');
    if (!accordionHeaders.length) return;

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const accordionContent = accordionItem?.querySelector('.accordion-content');
            if (!accordionContent) return;

            const isActive = header.classList.contains('active');

            // Fecha todos
            accordionHeaders.forEach(h => {
                h.classList.remove('active');
                const content = h.parentElement?.querySelector('.accordion-content');
                if (content) content.classList.remove('active');
            });

            // Abre se não estava ativo
            if (!isActive) {
                header.classList.add('active');          // gira o ícone
                accordionContent.classList.add('active'); // abre o conteúdo
            }
        });
    });
};

export default SetupAccordion;