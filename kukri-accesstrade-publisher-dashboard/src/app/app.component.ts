import { Component, ElementRef, Input, Renderer } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from "@angular/router";
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { 
    LocalizationService,
    LocalStorageService,
    ScrollService
} from "./shared/services";
import { localStorageName } from "./shared/constants";
import { Subscription } from 'rxjs/Subscription';
import { env } from '../environments/environment';

@Component( {
    selector: 'body',
    templateUrl: 'app.component.html'
} )

export class AppComponent {
    subscription: Subscription;

    @Input()
    googleTagManagerUrl: string = 'https://www.googletagmanager.com/ns.html?id=' + env.googleTagManagerId;
    googleTagManagerUrlSafe: SafeResourceUrl;
    metaTagDescription: string;

    constructor(
        private scrollService: ScrollService,
        private renderer: Renderer,
        private elementRef: ElementRef<HTMLElement>,
        private router: Router,
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService,
        private sanitizer: DomSanitizer,
        private route: ActivatedRoute) {
        this.subscription = scrollService.scroll.subscribe(( isScrollAvailable: boolean ) => {
            this.renderer.setElementClass( this.elementRef.nativeElement, 'modal-open', !isScrollAvailable );
        } );
        this.insertScriptForGoogleTagMamager();

        this.initMetaTag();
    }

    ngOnInit() {
        this.localizationService.init();
        this.googleTagManagerUrlSafe = this.sanitizer.bypassSecurityTrustResourceUrl( this.googleTagManagerUrl );
        this.localStorageService.setBooleanItem( localStorageName.isReloaded, true );
    }

    ngAfterContentInit() {
        this.localStorageService.setBooleanItem( localStorageName.isAppRunning, true );
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }

    initMetaTag() {
        this.route.queryParams.subscribe((params) => {
            const countryCode = params['country'];
            const localeCode = navigator.language.indexOf('-') >= 0 ? navigator.language.split('-')[0] : navigator.language;
            const code = countryCode ? countryCode : localeCode;
            if ((env.countryCode == 'ID' && code.toLowerCase() == 'id') || env.countryCode == 'TH' && localeCode.toLowerCase() == 'th') {
                this.metaTagDescription = env.localMetaTagDescription;
            } else {
                this.metaTagDescription = env.globalMetaTagDescription;
            }
        });
    }

    insertScriptForGoogleTagMamager() {
        const dataLayer = 'dataLayer';
        window[dataLayer] = window[dataLayer] || [];
        window[dataLayer].push({
            'gtm.start' : new Date().getTime(),
            event : 'gtm.js'
        });
        const s = document.createElement( 'script' );
        const scriptId = 'gtm_script';
        s.src = 'https://www.googletagmanager.com/gtm.js?id=' + env.googleTagManagerId;
        s.async = true;
        s.id = scriptId;
        const oldScript = document.getElementById( scriptId );
        if ( !oldScript ) {
            const e = document.getElementsByTagName( 'script' )[0];
            e.parentNode.insertBefore( s, e );
        }
    }
}
