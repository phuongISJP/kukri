import { Component, OnInit } from '@angular/core';
@Component( {
    selector: 'app-product-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.css'],
})
export class ProductFooterComponent {
    imageWidth: string = '';
    constructor() {
        this.imageWidth = window.innerWidth + 'px';
    }

}
