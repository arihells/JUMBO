import $ from 'jquery';
import observeAnimation from '../util/ObserveAnimation';
import backgroundEffect from '../util/BackgroundEffect';
import SearchHome from '../layout/SearchHome';

class Home {

	constructor() {

        $(document).ready(() => {
            new observeAnimation('.cta-button-final, .step, .service-card, .about-image, .about-text');
            new backgroundEffect();
            
            const selectElement = document.getElementById('penitenciariaSelect');
            if (selectElement) {
                const penitenciariaSelect = new SearchHome(selectElement);

                // Form submission handler
                document.querySelector('.form').addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const selectedData = penitenciariaSelect.getSelectedData();
                    
                    if (!selectedData) {
                        alert('Por favor, selecione uma penitenciária.');
                        return;
                    }

                    window.location.href = selectedData.value;
                    
                    //alert(`Penitenciária selecionada: ${selectedData.value}`);
                });
            }
        });
	}
}

export default new Home ();