import { applySourceSpanToExpressionIfNeeded } from '@angular/compiler/src/output/output_ast';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { localStorageName } from "./shared/constants";
import { LocalizationService, LocalStorageService } from "./shared/services";

@Component( {
    selector: 'body',
    templateUrl: 'app.component.html'
})

export class AppComponent {

    constructor(
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService,
        private router: Router ) {
    }

    ngOnInit() {
        this.localizationService.init();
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
}