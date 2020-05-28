import { fadeInOutAnimation } from '../../shared/animations/index';
import { CampaignService } from '../../shared/services/campaign/index';
import { Brand } from '../../shared/models/';
import { Component, ViewChild, ElementRef, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Location } from '@angular/common';

const maxRecordPerPage = 20;

@Component( {
    selector: 'app-search',
    templateUrl: './product-search.component.html',
    styleUrls: ['./search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})

export class ProductSearchComponent implements OnInit {
    @ViewChild( 'productSearchQuery', { static: false }) private productSearchQuery: ElementRef;
    query: string;
    isSearching: boolean;
    brands = [];
    allBrands = [];

    public constructor( private location: Location, private router: Router, private route: ActivatedRoute,
            private campaignService: CampaignService) {
        this.route.queryParams.subscribe( params => {
            this.query = params.query;
        });
    }

    ngOnInit() {
        this.getCampaignsAvailableForInfluencer();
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

    getCampaignsAvailableForInfluencer() {
        this.isSearching = true;
        this.campaignService.getCampaignsAvailableForInfluencer().subscribe(( brands: Brand[] ) => {
            if ( brands.length > 0 ) {
                this.allBrands = brands;
                const splitSize = 2;
                for ( let counter = 0; counter < brands.length && counter < maxRecordPerPage; counter += splitSize ) {
                    this.brands.push( this.allBrands.slice( counter, counter + splitSize ) );
                }
            }
            this.isSearching = false;
        });
    }
    
    searchForBrand(name: string) {
        this.query = name.split(' ')[0];
        this.onSubmit();
    }

    onScrollDown() {
        const splitSize = 2;
        const oldLength = this.brands.length*2;
        for ( let counter = oldLength; counter < this.allBrands.length && counter < ( oldLength + maxRecordPerPage ); counter += splitSize ) {
            this.brands.push( this.allBrands.slice( counter, counter + splitSize ) );
        }
    }
}
