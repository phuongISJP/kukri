import { fadeInOutAnimation } from '../../shared/animations/index';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ProductSummary } from '../../shared/models/product-result';
import { LocalStorageService, ProductService } from '../../shared/services';
import { filter } from 'rxjs/operators';
import { localStorageName } from '../../shared/constants';
import { RewardDetails } from 'src/app/shared/models/product/reward-details.model';

const maxRecordPerPage = 20;
const maxNumberOfDocuments = 500;

@Component( {
    selector: 'app-product-result',
    templateUrl: './product-result.component.html',
    styleUrls: ['./product-result.component.css', '../product-search/search-box.css', '../product/product.component.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})
export class ProductResultComponent implements OnInit {

    products = [];

    siteId: string =  '';
    startIndex: number = 0;
    keyword: string = '';

    isSearching: boolean = false;
    isLimitReached: boolean = false;
    isNoMoreResult: boolean = false;

    constructor( private route: ActivatedRoute, private location: Location,
            private localStorageService: LocalStorageService,
            private productService: ProductService, private router: Router) {
        this.siteId = this.localStorageService.getStringItem( localStorageName.currentSiteId );
    }

    ngOnInit() {
        this.route.queryParams.subscribe( params => {
            this.keyword = params.query;
            this.getProductSummaries();
        });
    }

    public back() {
        this.openSearch();
    }

    openSearch() {
        this.router.navigate( ['/dashboard/product-search'], { queryParams: { query: this.keyword.trim() }, replaceUrl: true });
    }

    getProductSummaries() {
        this.isSearching = true;
        this.isNoMoreResult = false;
        this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword )
            .subscribe( ( products: ProductSummary[] ) => {
                if ( products.length > 0 ) {
                    const splitSize = 2;
                    for ( let counter = 0; counter < products.length; counter += splitSize ) {
                        this.products.push( products.slice( counter, counter + splitSize ) );
                    }
                } else {
                    this.isNoMoreResult = true;
                }
                this.isSearching = false;
            } );
    }

    onScrollDown() {
        if (( this.startIndex + maxRecordPerPage ) > maxNumberOfDocuments) {
            this.isLimitReached = true;
        } else {
            if ( !this.isSearching ) {
                this.startIndex += maxRecordPerPage;
                this.getProductSummaries();
            }
        }
    }

    getRewardTypeAmountSold( rewards: RewardDetails[] ): RewardDetails[] {
        return rewards.filter( reward => reward.rate != null );
    }

    getRewardTypeFixedAmount( rewards: RewardDetails[] ): RewardDetails[] {
        return rewards.filter( reward => reward.rate == null );
    }
}
