import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { slider } from 'src/app/shared/animations';

@Component({
    templateUrl: 'bank-account.component.html',
    styleUrls: ['./bank-account.component.css'],
    animations: [slider]
})

export class BankAccountComponent {
    constructor() { }

    ngOnInit() {
    }

    prepareRoute(outlet: RouterOutlet): boolean {
        return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
    }
}