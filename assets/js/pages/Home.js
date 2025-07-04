import $ from 'jquery';
import observeAnimation from '../util/ObserveAnimation';
import backgroundEffect from '../util/BackgroundEffect';
import effectButtonClick from '../util/EffectButtonClick';

class Home {

	constructor() {

        $(document).ready(() => {
            observeAnimation();
            backgroundEffect();
            effectButtonClick();
        });
	}
}

export default new Home ();