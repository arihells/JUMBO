import $ from 'jquery';
import observeAnimation from '../util/ObserveAnimation';
import backgroundEffect from '../util/BackgroundEffect';
import buttonClickEffect from '../util/ButtonClickEffect';
import searchHome from '../layout/SearchHome';

class Home {

	constructor() {

        $(document).ready(() => {
            observeAnimation();
            backgroundEffect();
            searchHome();
            buttonClickEffect();
        });
	}
}

export default new Home ();