import $ from 'jquery';
import observeAnimation from '../util/ObserveAnimation';

class Home {

	constructor() {

        $(document).ready(() => {
            observeAnimation();
        });
	}
}

export default new Home ();