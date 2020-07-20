import { fadeInOutAnimation } from '../../shared/animations/index';
import { CampaignService } from '../../shared/services/campaign/index';
import { Brand } from '../../shared/models/';
import { Component, ViewChild, ElementRef, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { BaseComponent } from '../../shared/components';
import {
    localStorageName,
} from '../../shared/constants';
import { LocalStorageService, ProductService } from '../../shared/services';

@Component( {
    selector: 'app-search',
    templateUrl: './product-search.component.html',
    styleUrls: ['./search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})

export class ProductSearchComponent extends BaseComponent implements OnInit {
    @ViewChild( 'productSearchQuery', { static: false }) private productSearchQuery: ElementRef;
    query: string;
    brands = [];
    availableCampaignIds = [];

    public constructor( private location: Location, private router: Router, private route: ActivatedRoute,
            private campaignService: CampaignService, private productService: ProductService,
            private localStorageService: LocalStorageService) {
        super();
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
            this.router.navigate( ['/dashboard/product-result'],
                    { queryParams: { query: this.query.trim() } });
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
        this.showLoader();
        const siteId = this.localStorageService.getStringItem(localStorageName.currentSiteId);
        this.campaignService.getCampaignsAvailableForInfluencer(siteId).subscribe(( brands: Brand[] ) => {
            if ( brands.length > 0 ) {
                const splitSize = 2;
                for ( let counter = 0; counter < brands.length; counter += splitSize ) {
                    this.brands.push( brands.slice( counter, counter + splitSize ) );
                }
                brands.map(brand => this.availableCampaignIds.push(brand.id));
                this.productService.availableCampaignIds = this.availableCampaignIds;
            }
            this.hideLoader();
        });
    }

    searchForBrand(name: string) {
        this.query = name.split(' ')[0];
        this.onSubmit();
    }
}
