import {Component, ElementRef, Renderer2, ViewChild} from '@angular/core';

@Component( {
    selector: 'app-loader',
    templateUrl: 'loader.component.html',
    styleUrls: ['./loader.component.css']
})

export class LoaderComponent {

    static currentInstance: LoaderComponent;

    @ViewChild('element', {static: true}) element: ElementRef;

    constructor(private renderer: Renderer2) {
        LoaderComponent.currentInstance = this;
    }

    static show() {
        LoaderComponent.currentInstance.toggleShow(true);
    }

    static hide() {
        LoaderComponent.currentInstance.toggleShow(false);
    }

    private toggleShow(isShow) {
        if (isShow) {
            this.renderer.removeClass(this.element.nativeElement, 'd-none');
        } else {
            this.renderer.addClass(this.element.nativeElement, 'd-none');
        }
    }
}
