import { fadeInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Product, SortItem } from '../../shared/models/product-result';

const lowToHigh = 'ti-arrow-up-after';
const highToLow = 'ti-arrow-down-after';
const defaultImageUrl = 'https://contents.mediadecathlon.com/p431620/k$d605f51ea0aec445128f0b620372afd4/ao-thun-ngan-tay-leo-nui-da-ngoai-techfresh-50-cho-nam-xam-sam.jpg?&amp;f=800x800';

@Component( {
    selector: 'app-product-result',
    templateUrl: './product-result.component.html',
    styleUrls: ['./product-result.component.css', '../product-search/search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})
export class ProductResultComponent implements OnInit {

    sortItems: SortItem[];
    products = [];
    selectedSortKey: string;

    constructor( private location: Location ) { }

    ngOnInit() {
        this.initializeSortItems();
        this.initializeProductDetails();
    }

    public back() {
        this.location.back();
    }

    initializeSortItems() {
        const rewardSort: SortItem = new SortItem( 'reward', '', 'REWARD' );
        const priceSort: SortItem = new SortItem( 'price', '', 'PRICE' );
        this.sortItems = [rewardSort, priceSort];
    }

    initializeProductDetails() {
        const product1: Product = new Product( defaultImageUrl, 'Flare Dress', 2410000, 241000, 10, 'Rp' );
        const product2: Product = new Product( defaultImageUrl, 'Flare Dress', 2410000, 241000, 10, 'Rp' );
        const product3: Product = new Product( defaultImageUrl, 'Flare Dress', 2410000, 241000, 10, 'Rp' );
        const product4: Product = new Product( '', 'Flare Dress', 2410000, 241000, 10, 'Rp' );
        const product5: Product = new Product( '', 'Flare Dress', 2410000, 241000, 10, 'Rp' );
        const result = [product1, product2, product3, product4, product5];

        const resultSize = result.length;
        const splitSize = 2;
        for ( let counter = 0; counter < resultSize; counter += splitSize ) {
            this.products.push( result.slice( counter, counter + splitSize ) );
        }
    }

    toggleSort( sortKey: string ) {
        this.selectedSortKey = sortKey;
        this.sortItems.forEach(( sortItem: SortItem ) => {
            if ( sortKey == sortItem.key ) {
                if ( highToLow == sortItem.order ) {
                    sortItem.order = lowToHigh;
                } else {
                    sortItem.order = highToLow;
                }
            } else {
                sortItem.order = '';
            }
        });
    }
}
