import { fadeInOutAnimation } from '../../shared/animations/index';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ProductSummary } from '../../shared/models/product-result';
import { LocalStorageService } from '../../shared/services/common';
import { ProductService } from '../../shared/services/product/product.service';
import { filter } from 'rxjs/operators';

const lowToHigh = 'ti-arrow-up-after';
const highToLow = 'ti-arrow-down-after';
const defaultImageUrl = 'https://contents.mediadecathlon.com/p431620/k$d605f51ea0aec445128f0b620372afd4/ao-thun-ngan-tay-leo-nui-da-ngoai-techfresh-50-cho-nam-xam-sam.jpg?&amp;f=800x800';
const maxRecordPerPage = 20;
const maxNumberOfDocuments = 500;

@Component( {
    selector: 'app-product-result',
    templateUrl: './product-result.component.html',
    styleUrls: ['./product-result.component.css', '../product-search/search-box.css', '../product/product.component.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' },
    providers: [LocalStorageService, ProductService]
})
export class ProductResultComponent implements OnInit {

    products = [];
    selectedSortKey: string;

    siteId: string =  '';
    startIndex: number = 0;
    sortKey: string = 'rewards.price';
    sortOrder: string = 'desc';
    nameKeyword: string = '';

    isSearching: boolean = false;
    isLimitReached: boolean = false;
    isNoMoreResult: boolean = false;

    constructor( private route: ActivatedRoute, private location: Location,
            private localStorageService: LocalStorageService,
            private productService: ProductService, private router: Router) {
        this.siteId = this.localStorageService.getStringItem( 'currentSiteId' );
    }

    ngOnInit() {
        this.route.queryParams.subscribe( params => {
            this.nameKeyword = params.query;
            this.getProductSummaries();
        });
    }

    public back() {
        this.location.back();
    }

    openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }

    getProductSummaries() {
        this.isSearching = true;
        this.isNoMoreResult = false;
        this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.nameKeyword )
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
}
