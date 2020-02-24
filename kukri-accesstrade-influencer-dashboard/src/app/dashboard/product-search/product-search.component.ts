import { slideInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, switchMap } from 'rxjs/operators';
import { Location } from '@angular/common';
@Component( {
    selector: 'app-search',
    templateUrl: './product-search.component.html',
    styleUrls: ['./product-search.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '' }
})

export class ProductSearchComponent {

    query: string;

    public constructor( private location: Location, private router: Router ) { }

    public back() {
        this.location.back();
    }

    onSubmit() {
        if ( this.validateQuery() ) {
            this.router.navigate( ['/dashboard'], { queryParams: { query: this.query } });
        }
    }

    private validateQuery(): boolean {
        return this.query ? this.query.trim().length > 0 : false;
    }
}
