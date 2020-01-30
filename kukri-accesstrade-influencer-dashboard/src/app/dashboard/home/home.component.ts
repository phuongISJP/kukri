import { Component } from '@angular/core';
import { BaseComponent } from '../../shared/components';

@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css']
})

export class HomeComponent extends BaseComponent {

    ngOnInit() {
        this.showLoader();
        setTimeout(() => this.hideLoader(), 1000 );
    }
}
