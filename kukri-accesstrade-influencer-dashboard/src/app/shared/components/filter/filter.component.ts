import { ALL, CategoryFilter, FilterRequest, MAX_PRICE_DEFAULT } from './../../models/filter/category-filter.model';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignService, SiteService } from '../../services';
import { initialize as initializeScript } from './filter-initial-script';
import { commaJoining, mainCategoryType } from '../../constants';

@Component( {
    selector: 'app-filter',
    templateUrl: './filter.component.html'
} )
export class FilterComponent implements OnInit {

    isBrandPage: boolean = false;
    selectedBrand: string = ALL;
    selectedCampaignCategoryType: string;
    showBrandFilter: boolean = true;
    minPrice: string;
    maxPrice: string;
    oldMinPrice: string;
    oldMaxPrice: string;
    productCategories: CategoryFilter[] = [];
    productCategoriesSearched: CategoryFilter[] = [];
    productCategoriesTags: string[] = [];
    brands: string[] = [];
    showCategoryAndPrice = true;
    maxPriceDefault = MAX_PRICE_DEFAULT;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private campaignService: CampaignService,
        private siteService: SiteService ) {
        this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    }
    ngOnInit(): void {
        this.setValueFromPathParams();
        if ( this.isBrandPage ) {
            this.getProductCategories();
        } else {
            this.getBrands();
        }
    }

    setValueFromPathParams() {
        this.route.queryParams.subscribe( queryParams => {
            if ( !queryParams.keyword ) {
                this.showBrandFilter = false;
                this.isBrandPage = true;
            }
            if ( queryParams.brand ) {
                this.selectedBrand = queryParams.brand;
            }
            if ( queryParams.campaignCategoryType ) {
                this.selectedCampaignCategoryType = queryParams.campaignCategoryType;
                
            }
            this.setShowCategoryAndPrice();
        } );
    }

    getProductCategories() {
        this.campaignService.getProductCategories( this.selectedBrand, this.selectedCampaignCategoryType ).subscribe(( data: string[] ) => {
            this.productCategories = [new CategoryFilter( 0, ALL, true )]
            this.productCategoriesTags = [ALL];
            for ( var index = 0; index < data.length; index++ ) {
                this.productCategories.push( new CategoryFilter( index + 1, data[index], true ) );
            }
            this.getProductCategoriesTags();
            this.productCategoriesSearched = this.productCategories;
            this.initScript();
        } );
    }

    getBrands() {
        this.campaignService.getCampaignsAvailableForInfluencer( this.siteService.getCurrentSiteId() ).subscribe( data => {
            if ( this.selectedCampaignCategoryType ) {
                this.brands = data[this.getSelectedCampaignCategory( this.selectedCampaignCategoryType )].map( campaignCategory => campaignCategory.name );
            } else {
                this.brands = Array.prototype.concat.apply( [], Object.values( data ) ).map( campaignCategory => campaignCategory.name ).filter(( v, i, a ) => a.indexOf( v ) === i );
            }
        } );
    }

    getSelectedCampaignCategory( selectedCampaignCategoryType: string ): string {
        switch ( selectedCampaignCategoryType ) {
            case "ECOMMERCE": return mainCategoryType.ECOMMERCE;
            case "FINANCIAL": return mainCategoryType.FINANCIAL;
            case "OTHERS": return mainCategoryType.OTHERS;
            default: return mainCategoryType.ECOMMERCE;
        }
    }

    searchCategory( event: any ) {
        this.productCategoriesSearched = this.productCategories.filter( category => category.categoryName.toLowerCase().includes( event.target.value.toLowerCase() ) );
    }

    controlCategoryFilter( index: number, event: any ) {
        const checked = event.target.checked;
        if ( index == 0 ) {
            this.handleCheckAll( checked );
        } else {
            this.handleCheckItem( index, checked );
        }
        this.getProductCategoriesTags();
    }

    getProductCategoriesTags() {
        const checkedTags = this.productCategories.filter( category => category.checked ).map( categoryTag => categoryTag.categoryName );
        if ( checkedTags.length == 0 ) {
            this.productCategoriesTags = [];
        } else if ( checkedTags[0] == ALL ) {
            this.productCategoriesTags = [ALL];
        } else if ( checkedTags.length < 3 ) {
            this.productCategoriesTags = checkedTags;
        } else {
            this.productCategoriesTags = checkedTags.slice( 0, 2 );
            this.productCategoriesTags.push( "..." );
        }
    }

    checkAllBrand() {
        this.selectedBrand = ALL;
        this.setShowCategoryAndPrice();
        this.getProductCategories();
    }

    checkBrand( event: any ) {
        this.selectedBrand = event.target.value;
        this.setShowCategoryAndPrice();
        this.getProductCategories();
    }

    isAllChecked(): boolean {
        for ( let index = 1; index < this.productCategories.length; index++ ) {
            if ( !this.productCategories[index].checked ) {
                return false;
            }
        }
        return true;
    }

    redirectSearch() {
        this.minPrice = document.getElementById( "min-price-input" )['value'];
        this.maxPrice = document.getElementById( "max-price-input" )['value'];
        const filterRequest = new FilterRequest(null, null, null, null);
        if ( this.isBrandPage ) {
        } else {
            this.redirectSearchPage(filterRequest);
        }
    }

    handleCheckItem( index: number, checked: any ) {
        this.productCategories[index].checked = checked;
        if ( this.isAllChecked() ) {
            this.productCategories[0].checked = true;
        } else {
            this.productCategories[0].checked = false;
        }
    }

    handleCheckAll( checked: any ) {
        if ( checked ) {
            this.productCategories.forEach( category => category.checked = true );
        } else {
            this.productCategories.forEach( category => category.checked = false );
        }
    }

    initScript() {
      initializeScript();
    }
    
    private redirectSearchPage(filterRequest: FilterRequest) {
        if (this.selectedBrand !== ALL) {
          filterRequest.brand = this.selectedBrand;
        }
        const checkedCategories = this.productCategories.filter(category => category.checked);
        if (checkedCategories.length > 0 && checkedCategories[0].id !== 0) {
          filterRequest.categories = checkedCategories.map(categoryChecked => categoryChecked.categoryName).join(commaJoining);
        }
        if (this.minPrice !== '0') {
          filterRequest.minPrice = Number.parseInt(this.minPrice);
        }

        if (this.maxPrice !== '0') {
          filterRequest.maxPrice = Number.parseInt(this.maxPrice);
        }
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: filterRequest,
          queryParamsHandling: 'merge'
        });
    }
    
    private setShowCategoryAndPrice() {
        if (this.selectedCampaignCategoryType !== "ECOMMERCE") {
            this.showCategoryAndPrice = false;
            this.maxPriceDefault = 0;
        } else if ( this.selectedBrand === ALL) {
            this.showCategoryAndPrice = false;
            this.maxPriceDefault = 0;
        } else {
            this.showCategoryAndPrice = true;
            this.maxPriceDefault = MAX_PRICE_DEFAULT;
        }
    }

}
