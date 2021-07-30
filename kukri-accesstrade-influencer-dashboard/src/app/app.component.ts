import { applySourceSpanToExpressionIfNeeded } from '@angular/compiler/src/output/output_ast';
import { Component, Input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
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

    constructor(
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService,
        private router: Router,
        private sanitizer: DomSanitizer ) {
            this.insertScriptForGoogleTagMamager();
    }

    ngOnInit() {
        this.localizationService.init();
        this.googleTagManagerUrlSafe = this.sanitizer.bypassSecurityTrustResourceUrl( this.googleTagManagerUrl );
    }

    ngAfterContentInit() {
        this.localStorageService.setBooleanItem( localStorageName.isAppRunning, true );
        if (this.isInApp()) {
            this.router.navigate( ['/user-redirection'] );
        }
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
            const e = document.getElementsByTagName( 'script' )[0];
            e.parentNode.insertBefore( s, e );
        }
    }
}