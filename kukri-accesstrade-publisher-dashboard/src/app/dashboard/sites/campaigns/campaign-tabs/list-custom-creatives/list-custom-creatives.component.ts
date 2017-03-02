import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component( {
    templateUrl: 'list-custom-creatives.component.html'
})

export class ListCustomCreativesComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute ) { }

    ngOnInit() {
    }
}