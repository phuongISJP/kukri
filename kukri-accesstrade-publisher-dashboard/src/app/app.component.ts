import { Component, Renderer, ElementRef } from '@angular/core';
import { Router, NavigationEnd } from "@angular/router";
import { ScrollService } from "./shared/services";
import { languageCodeSeparator } from "./shared/constants";
import { Subscription } from 'rxjs/Subscription';
import { TranslateService } from 'ng2-translate';
import { env } from '../environments/environment';

declare var ga: Function;

@Component( {
    selector: 'body',
    templateUrl: 'app.component.html'
})

export class AppComponent {
    subscription: Subscription;

    constructor( private scrollService: ScrollService, private renderer: Renderer, private elementRef: ElementRef, private router: Router, private translate: TranslateService ) {
        this.subscription = scrollService.scroll.subscribe(( isScrollAvailable: boolean ) => {
            this.renderer.setElementClass( this.elementRef.nativeElement, 'modal-open', !isScrollAvailable );
        });

        ga( 'create', env.googleAnalyticsTrackingId );
        router.events.distinctUntilChanged(( previous: any, current: any ) => {
            if ( current instanceof NavigationEnd ) {
                return previous.url === current.url;
            }

            return true;
        }).subscribe(( change: any ) => {
            ga( 'send', 'pageview', change.url )
        });
    }
    
    ngOnInit() {
        if ( !localStorage['locale'] ) {
            localStorage['locale'] = navigator.language.split(languageCodeSeparator)[0];
        }
        
        this.translate.use(localStorage['locale']);
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}