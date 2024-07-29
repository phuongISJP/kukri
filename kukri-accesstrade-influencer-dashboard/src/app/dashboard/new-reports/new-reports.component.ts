import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {slider} from '../../shared/animations';
@Component( {
    selector: 'app-report',
    templateUrl: './new-reports.component.html',
    styleUrls: ['./new-reports.component.css'],
    animations: [slider]
})

export class NewReportsComponent {

    prepareRoute(outlet: RouterOutlet): boolean {
        return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
    }
}
