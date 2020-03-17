import { fadeInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit, ViewChild, ElementRef} from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
@Component( {
    selector: 'app-search',
    templateUrl: './product-search.component.html',
    styleUrls: ['./search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})

export class ProductSearchComponent {
    @ViewChild('productSearchQuery', {static: false}) private productSearchQuery: ElementRef;
    query: string;

    public ngAfterViewInit(): void {
        this.productSearchQuery.nativeElement.focus();
      }

    public constructor( private location: Location, private router: Router ) { }
    public back() {
        this.location.back();
    }

    onSubmit() {
        if ( this.validateQuery() ) {
            this.router.navigate( ['/dashboard/product-result'], { queryParams: { query: this.query.trim() } });
        }
    }

    validateQuery(): boolean {
        return this.query ? this.query.trim().length > 0 : false;
    }
}
