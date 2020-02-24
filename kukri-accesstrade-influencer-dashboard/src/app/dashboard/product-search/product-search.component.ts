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
    host: { '[@slideInOutAnimation]': '' 
        }
})
export class ProductSearchComponent implements OnInit {
    
    query : string;
    public constructor( private location: Location, private router: Router  ) {
    }

    ngOnInit() {
    }

    public back() {
        this.location.back();
    }

    onChange( event: any ) {
        this.query = event.target.value;
    }

    onSubmit() {
        if ( this.query.trim() ) {
            this.router.navigate( ['/dashboard'], { queryParams: { name: this.query } });
        }
    }
}
