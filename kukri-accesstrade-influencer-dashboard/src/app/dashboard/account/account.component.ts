import {AfterViewInit, Component, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { slider } from 'src/app/shared/animations';
@Component({
  templateUrl: './account.component.html',
  animations: [slider]
})
export class AccountComponent implements OnInit {

    constructor() {
    }

    ngOnInit() {
    }

    prepareRoute(outlet: RouterOutlet): boolean {
        return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
    }
}
