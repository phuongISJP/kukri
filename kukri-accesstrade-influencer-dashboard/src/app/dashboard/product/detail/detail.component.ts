import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, switchMap } from 'rxjs/operators';
import { Location } from '@angular/common';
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
    //use for replacing width: 100% style because of animation needed for sliding image.
    imageWidth: string = '';
    maxImageWidthForDesktop: number = 720;
    public constructor( private route: ActivatedRoute, private location: Location ) {
    }

    ngOnInit() {
        this.imageWidth = window.innerWidth > this.maxImageWidthForDesktop ? this.maxImageWidthForDesktop + 'px' : window.innerWidth + 'px';
    }
    public back() {
        this.location.back();
    }
}
