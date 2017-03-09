import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component( {
    templateUrl: 'list-banners.component.html'
})

export class ListBannersComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute ) { }

    ngOnInit() {
    }
}