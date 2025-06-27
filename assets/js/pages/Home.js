import $ from 'jquery';
import observeAnimation from '../util/ObserveAnimation';
import backgroundEffect from '../util/BackgroundEffect';

class Home {

	constructor() {

        $(document).ready(() => {
            observeAnimation();
            backgroundEffect();
        });
	}
}

export default new Home ();