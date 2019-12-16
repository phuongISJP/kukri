import { Component, Renderer, ElementRef } from '@angular/core';
import { Router, NavigationEnd } from "@angular/router";
import { ScrollService, LocalizationService, LocalStorageService } from "./shared/services";
import { localStorageName } from "./shared/constants";
import { Subscription } from 'rxjs/Subscription';
import { env } from '../environments/environment';
import { PureChat } from './shared/assets/scripts/purechat/purechat';

declare var ga: Function;

@Component( {
    selector: 'body',
    templateUrl: 'app.component.html'
} )

export class AppComponent {
    subscription: Subscription;

    constructor(
        private scrollService: ScrollService,
        private renderer: Renderer,
        private elementRef: ElementRef<HTMLElement>,
        private router: Router,
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService ) {
        this.subscription = scrollService.scroll.subscribe(( isScrollAvailable: boolean ) => {
            this.renderer.setElementClass( this.elementRef.nativeElement, 'modal-open', !isScrollAvailable );
        } );

        ga( 'create', env.googleAnalyticsTrackingId );
        router.events.distinctUntilChanged(( previous: any, current: any ) => {
            if ( current instanceof NavigationEnd ) {
                return previous.url === current.url;
            }

            return true;
        } ).subscribe(( change: any ) => {
            ga( 'send', 'pageview', change.url )
        } );
    }

    ngOnInit() {
        this.localizationService.init();
        if ( env.isChatEnabled ) {
            new PureChat();
        }
    }

    ngAfterContentInit() {
        this.localStorageService.setBooleanItem( localStorageName.isAppRunning, true );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}
