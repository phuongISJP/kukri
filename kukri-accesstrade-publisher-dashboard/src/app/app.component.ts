import { Component, Renderer, ElementRef } from '@angular/core';
import { ScrollService } from "./shared/services";
import { Subscription } from 'rxjs/Subscription';
import { TranslateService } from 'ng2-translate';

@Component( {
    selector: 'body',
    templateUrl: 'app.component.html'
})

export class AppComponent {
    subscription: Subscription;

    constructor( 　private scrollService: ScrollService, 　private renderer: Renderer, 　private elementRef: ElementRef, private translate: TranslateService ) {
        
    
        this.subscription = scrollService.scroll.subscribe(
            ( isScrollAvailable: boolean ) => {
                this.renderer.setElementClass( this.elementRef.nativeElement, 'modal-open', !isScrollAvailable );
            });
    }
    
    ngOnInit() {
        if ( !localStorage['locale'] ) {
            localStorage['locale'] = navigator.language;
        }
        
        this.translate.use(localStorage['locale']);
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}