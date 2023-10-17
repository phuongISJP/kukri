import { Component, Input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { env } from 'src/environments/environment';
import { localStorageName } from "./shared/constants";
import { LocalizationService, LocalStorageService } from "./shared/services";

@Component( {
    selector: 'body',
    templateUrl: 'app.component.html'
})

export class AppComponent {
    @Input()
    googleTagManagerUrl: string = 'https://www.googletagmanager.com/ns.html?id=' + env.googleTagManagerId;
    googleTagManagerUrlSafe: SafeResourceUrl;
    metaTagDescription: string;
    loginGoogleClientId: string;

    constructor(
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService,
        private router: Router,
        private sanitizer: DomSanitizer,
        private activatedRoute: ActivatedRoute ) {
            this.insertScriptForGoogleTagMamager();
            this.initMetaTag();
            this.loginGoogleClientId = env.loginGoogleClientId;
    }

    ngOnInit() {
        this.localizationService.init();
        this.googleTagManagerUrlSafe = this.sanitizer.bypassSecurityTrustResourceUrl( this.googleTagManagerUrl );
        this.localStorageService.setBooleanItem( localStorageName.isReloaded, true );
    }

    ngAfterContentInit() {
        this.localStorageService.setBooleanItem( localStorageName.isAppRunning, true );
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
            const e = document.getElementsByTagName( 'head' )[0];
            e.appendChild(s);
        }
    }

    initMetaTag() {
        this.activatedRoute.queryParams.subscribe((params) => {
            const countryCode = params['country'] || '';
            const localeCode = navigator.language.indexOf('-') >= 0 ? navigator.language.split('-')[0] : navigator.language;
            if (localeCode.toLowerCase() == 'id' || countryCode.toLowerCase() == 'id') {
                this.metaTagDescription = env.metaTagDescriptions['ID'];
            } else if (localeCode.toLowerCase() == 'th' || countryCode.toLowerCase() == 'th') {
                this.metaTagDescription = env.metaTagDescriptions['TH'];
            } else {
                this.metaTagDescription = env.metaTagDescriptions['EN'];
            }
        });
    }
}