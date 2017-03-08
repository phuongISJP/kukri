import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component( {
    templateUrl: 'list-text-links.component.html'
})

export class ListTextLinksComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute ) { }

    ngOnInit() {
    }
}