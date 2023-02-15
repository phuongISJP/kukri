import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {slider} from '../../shared/animations';
@Component( {
    selector: 'app-report',
    templateUrl: './reports.component.html',
    styleUrls: ['./reports.component.css'],
    animations: [slider]
})

export class ReportsComponent {

    prepareRoute(outlet: RouterOutlet): boolean {
        return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
    }
}
