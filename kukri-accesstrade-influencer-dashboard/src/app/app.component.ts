import { Component } from '@angular/core';
import { localStorageName } from "./shared/constants";
import { LocalizationService, LocalStorageService } from "./shared/services";

@Component( {
    selector: 'body',
    templateUrl: 'app.component.html'
})

export class AppComponent {

    constructor(
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService ) {
    }

    ngOnInit() {
        this.localizationService.init();
    }

    ngAfterContentInit() {
        this.localStorageService.setBooleanItem( localStorageName.isAppRunning, true );
    }
}