import { Component } from '@angular/core';

import { LocalizationService } from "./shared/services";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

    constructor(
        private localizationService: LocalizationService) {
    }

    ngOnInit() {
        this.localizationService.init();
    }
}
