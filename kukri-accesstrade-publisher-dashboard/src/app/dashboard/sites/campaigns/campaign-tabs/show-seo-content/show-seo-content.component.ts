import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component( {
    templateUrl: 'show-seo-content.component.html'
})

export class ShowSeoContentComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute ) { }

    ngOnInit() {
    }
}