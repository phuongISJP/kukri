import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component( {
    templateUrl: 'show-product-feed.component.html'
})

export class ShowProductFeedComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute ) { }

    ngOnInit() {
    }
}