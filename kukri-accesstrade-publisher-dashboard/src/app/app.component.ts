import { Component, Renderer, ElementRef } from '@angular/core';
import { ScrollService } from "./shared/services";
import { Subscription } from 'rxjs/Subscription';

@Component( {
    selector: 'body',
    templateUrl: 'app.component.html'
})

export class AppComponent {
    subscription: Subscription;

    constructor( 　private scrollService: ScrollService, 　private renderer: Renderer, 　private elementRef: ElementRef ) {
        this.subscription = scrollService.scroll.subscribe(
            ( isModalOpened: boolean ) => {
                this.changeScrollStype( isModalOpened );
            });
    }

    changeScrollStype( isModalOpened: boolean ) {
        this.renderer.setElementClass( this.elementRef.nativeElement, 'modal-open', isModalOpened );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}