import { Component, OnInit } from '@angular/core';
import { BaseComponent } from '../shared/components';

@Component({
    selector: 'app-dashboard',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends BaseComponent implements OnInit {
    constructor() {
        super();
    }

    ngOnInit() {
    }
}