import { Component, OnInit } from '@angular/core';
import { slideInOutAnimation } from '../../../../shared/animations/index';
import { Location } from '@angular/common';
@Component( {
    selector: 'app-product-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
})
export class ProductHeaderComponent {


    constructor( private location: Location) {
    }
    public back() {
        this.location.back();
    }
}
