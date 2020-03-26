import { fadeInOutAnimation } from '../../shared/animations/index';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location, ViewportScroller } from '@angular/common';
import { Product, SortItem } from '../../shared/models/product-result';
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

    sortItems: SortItem[];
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
            private productService: ProductService, private router: Router,
            private viewportScroller: ViewportScroller) {
        this.siteId = this.localStorageService.getStringItem( 'currentSiteId' );

        this.router.events.pipe( filter( e => e instanceof Scroll ) ).subscribe(( e: any ) => {
            setTimeout(() => {
                this.viewportScroller.scrollToPosition( e.position ? e.position : [0, 0] );
            });
        });
    }

    ngOnInit() {
        this.initializeSortItems();
        this.route.queryParams.subscribe( queryParams => {
            this.nameKeyword = queryParams.query;
            this.getProducts();
        });
    }

    public back() {
        this.location.back();
    }

    initializeSortItems() {
        const rewardSort: SortItem = new SortItem( 'rewards.price', '', 'REWARD' );
        const priceSort: SortItem = new SortItem( 'price', '', 'PRICE' );
        this.sortItems = [rewardSort, priceSort];
    }

    toggleSort( sortKey: string ) {
        this.selectedSortKey = sortKey;
        this.sortItems.forEach( ( sortItem: SortItem ) => {
            if ( sortKey == sortItem.key ) {
                if ( highToLow == sortItem.order ) {
                    sortItem.order = lowToHigh;
                    this.sortOrder = 'asc';
                } else {
                    sortItem.order = highToLow;
                    this.sortOrder = 'desc';
                }
                this.sortKey = sortKey;
                this.products.length = 0;
                this.getProducts();
            } else {
                sortItem.order = '';
            }
        } );
    }

    openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }

    getProducts() {
        this.isSearching = true;
        this.isNoMoreResult = false;
        this.productService.findProducts( this.siteId, this.startIndex, this.sortKey, this.sortOrder, this.nameKeyword )
            .subscribe( ( products: Product[] ) => {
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
                this.getProducts();
            }
        }
    }

    openProductDetailPage( id ) {
        this.router.navigate( [`/dashboard/product/${id}`] );
    }
}
