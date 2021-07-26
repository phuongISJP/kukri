import { fadeInOutAnimation } from '../../shared/animations/index';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ProductSummary } from '../../shared/models/product-result';
import { CreativeService, LocalStorageService, ProductService } from '../../shared/services';
import { filter } from 'rxjs/operators';
import { localStorageName } from '../../shared/constants';
import { RewardDetails } from 'src/app/shared/models/product/reward-details.model';
import { initialize as initializeScript } from './result-page-initial-script';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { CreativeSummary } from './../../shared/models/creative/creative-summary.model';
import { CreativeDetails } from './../../shared/models/creative/creative-details.model';

const maxRecordPerPage = 20;
const maxNumberOfDocuments = 500;

@Component( {
    selector: 'app-result-page',
    templateUrl: './result-page.component.html',
    styleUrls: ['./result-page.component.css']
})
export class ResultPageComponent implements OnInit {

    products = [];
    creativeSummarys: CreativeSummary[] = [];
    creatives: CreativeDetails[] = [];
    isShowCreative: boolean = false;
    isShowProduct: boolean = false;

    siteId: string =  '';
    startIndex: number = 0;
    keyword: string = '';

    isSearching: boolean = false;
    isLimitReached: boolean = false;
    isNoMoreResult: boolean = false;

    constructor( private route: ActivatedRoute, private location: Location,
            private localStorageService: LocalStorageService,
            private productService: ProductService, private router: Router, private creativeService: CreativeService) {
        this.siteId = this.localStorageService.getStringItem( localStorageName.currentSiteId );
    }

    ngOnInit() {
        this.route.queryParams.subscribe( params => {
            this.keyword = params.query;
            this.getCreativeProductSummaries();
        });
    }

    back() {
        this.router.navigate( ['/dashboard'], { queryParams: { query: this.keyword.trim() }, replaceUrl: true });
    }

    backToSearchPage(keyword: String) {
        this.router.navigate( ['/dashboard/result-page'], { queryParams: { query: keyword.trim() }, replaceUrl: true });
    }

    getCreativeProductSummaries() {
        this.isSearching = true;
        forkJoin( [ this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword ),
            this.creativeService.findCreativesByKeyword(this.keyword) ] ).subscribe( data => {
                this.products = data[0];
                this.creatives = data[1].reduce((a, b) => a.concat(b.creatives), []);
                this.isShowCreative = this.creatives.length > 0;
                this.isShowProduct = this.products.length > 0;
                this.isSearching = false;
                this.initScript();
        } );
    }

    getProductSummaries() {
        if (this.isShowProduct) {
            this.isSearching = true;
            this.isNoMoreResult = false;
            this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword )
            .subscribe( ( products: ProductSummary[] ) => {
                if ( products.length > 0 ) {
                    this.products = this.products.concat(products);
                } else {
                    this.isNoMoreResult = true;
                }
                this.isSearching = false;
            } );
        }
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

    validateQuery(): boolean {
        return this.keyword ? this.keyword.trim().length > 0 : false;
    }

    initScript() {
        initializeScript();
    }
}
