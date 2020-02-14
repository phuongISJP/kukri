import { Component, OnInit } from '@angular/core';
import { footerSlideInOutAnimation } from '../../../../shared/animations/index';
import {
    trigger,
    state,
    style,
    animate,
    transition
} from '@angular/animations';
@Component( {
    selector: 'app-product-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.css'],
    animations: [footerSlideInOutAnimation],
    host: { '[@flyInOut]': '' }
})
export class ProductFooterComponent {


    constructor() {
    }

}
