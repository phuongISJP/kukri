import { fadeInOutAnimation } from '../../shared/animations/index';
import { Component, ViewChild, ElementRef, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
@Component( {
    selector: 'app-search',
    templateUrl: './product-search.component.html',
    styleUrls: ['./search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})

export class ProductSearchComponent {
    @ViewChild( 'productSearchQuery', { static: false }) private productSearchQuery: ElementRef;
    query: string;

    public constructor( private location: Location, private router: Router, private route: ActivatedRoute ) {
        this.route.queryParams.subscribe( params => {
            this.query = params.query;
        });
    }

    public ngAfterViewInit(): void {
        this.productSearchQuery.nativeElement.focus();
    }

    public back() {
        this.router.navigate( [''], { replaceUrl: true });
    }

    onSubmit() {
        if ( this.validateQuery() ) {
            this.router.navigate( ['/dashboard/product-result'], { queryParams: { query: this.query.trim() } });
        }
    }

    validateQuery(): boolean {
        return this.query ? this.query.trim().length > 0 : false;
    }

    @HostListener( 'window:popstate', ['$event'] )
    onPopState( event ) {
        this.back();
    }
}
