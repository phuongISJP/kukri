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

    constructor(
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService,
        private router: Router,
        private sanitizer: DomSanitizer,
        private activatedRoute: ActivatedRoute ) {
            this.insertScriptForGoogleTagMamager();
            this.initMetaTag();
    }

    ngOnInit() {
        this.localizationService.init();
        this.googleTagManagerUrlSafe = this.sanitizer.bypassSecurityTrustResourceUrl( this.googleTagManagerUrl );
    }

    ngAfterContentInit() {
        this.localStorageService.setBooleanItem( localStorageName.isAppRunning, true );
        if ( this.isInApp() ) {
            this.redirectWithQueryParams( '/user-redirection' );
        }
    }

    redirectWithQueryParams( targetPath: string ) {
        this.router.navigate( [targetPath], {
            relativeTo: this.activatedRoute,
            queryParams: this.activatedRoute.snapshot.queryParams,
            queryParamsHandling: 'merge',
        } );
    }

    isInApp(): boolean {
        const userAgent = window.navigator.userAgent;
        const rules = [
          'WebView',
          '(iPhone|iPod|iPad)(?!.*Safari\/)',
          'Android.*(wv|\.0\.0\.0)',
        ];
        const regex = new RegExp(`(${rules.join('|')})`, 'ig');
        return Boolean(userAgent.match(regex));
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