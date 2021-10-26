import { LoaderComponent } from './loader/loader.component'

export abstract class BaseComponent {

    showLoader() {
        LoaderComponent.show();
    }

    hideLoader() {
        LoaderComponent.hide();
    }

    encodeURIComponent(str: string) {
        return encodeURIComponent(str).replace(/[- _.!~*'()]/g, c => '%' + c.charCodeAt(0).toString(16));
    }
}
