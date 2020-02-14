import { Component, OnInit } from '@angular/core';
import { slideInOutAnimation } from '../../../shared/animations/index';
@Component( {
    selector: 'app-detail',
    templateUrl: './detail.component.html',
    styleUrls: ['./detail.component.css'],
})
export class DetailComponent implements OnInit {
    productName: string = 'FLARE DRESS';
    price: number = 2410000;
    reward: number = 10;
    description: string = 'description';
    constructor() { }

    ngOnInit() {
    }

}
