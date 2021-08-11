import { ALL, CategoryFilter, FilterRequest, MAX_PRICE_DEFAULT } from './../../models/filter/category-filter.model';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignService, SiteService } from '../../services';
import { initialize as initializeScript } from './filter-initial-script';
import { commaJoining, mainCategoryType } from '../../constants';
import { forkJoin } from 'rxjs';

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
    selectedMinPrice: string = '0';
    selectedMaxPrice: string = '0';
    productCategories: CategoryFilter[] = [];
    productCategoriesSearched: CategoryFilter[] = [];
    productCategoriesTags: string[] = [];
    brands: string[] = [];
    searchedBrands: string[] = [];
    showCategoryAndPrice = false;
    ecommerceBrands: string[] = [];
    selectedCategories: string[];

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
            if ( queryParams.brandPage ) {
                this.showBrandFilter = false;
                this.isBrandPage = true;
            }
            if ( queryParams.brand ) {
                this.selectedBrand = queryParams.brand;
                this.showCategoryAndPrice = true;
            }
            if ( queryParams.campaignCategoryType ) {
                this.selectedCampaignCategoryType = queryParams.campaignCategoryType;
            }
            if ( queryParams.minPrice ) {
                this.selectedMinPrice = queryParams.minPrice;
            }
            if ( queryParams.maxPrice ) {
                this.selectedMaxPrice = queryParams.maxPrice;
            }
            if ( queryParams.categories ) {
                this.selectedCategories = queryParams.categories.split(',');
            }
        } );
    }

    getProductCategories() {
        forkJoin( [this.campaignService.getProductCategories( this.selectedBrand, this.selectedCampaignCategoryType ),
            this.campaignService.getMaxPrice( )] ).subscribe(( data ) => {
                this.handleProductCategory(data);
        } );
    }

    private handleProductCategory(data: [any, number]) {
        const productCategoriesData = data[0];
        this.productCategories = [new CategoryFilter(0, ALL, false)];
        this.productCategoriesTags = [ALL];
        for (var index = 0; index < productCategoriesData.length; index++) {
            if (this.selectedCategories && this.selectedCategories.find(category => category === productCategoriesData[index])) {
                this.productCategories.push(new CategoryFilter(index + 1, productCategoriesData[index], true));
            } else {
                this.productCategories.push(new CategoryFilter(index + 1, productCategoriesData[index], false));
            }
        }
        this.getProductCategoriesTags();
        this.productCategoriesSearched = this.productCategories;
        this.maxPrice = data[1].toString();
        this.initScript();
    }

    getMaxPrice() {
        this.campaignService.getMaxPrice( ).subscribe(( data: number ) => {
            this.maxPrice = data.toString();
        } );
    }

    getBrands() {
        forkJoin( [this.campaignService.getCampaignsAvailableForInfluencer( this.siteService.getCurrentSiteId() ),
            this.campaignService.getProductCategories( this.selectedBrand, this.selectedCampaignCategoryType ),
            this.campaignService.getMaxPrice( )] ).subscribe( data => {
                const availables = data[0];
            this.ecommerceBrands = availables[ mainCategoryType.ECOMMERCE ].map( campaignCategory => campaignCategory.name );
            if ( this.selectedCampaignCategoryType ) {
                this.brands = availables[this.getSelectedCampaignCategory( this.selectedCampaignCategoryType )].map( campaignCategory => campaignCategory.name );
            } else {
                this.brands = Array.prototype.concat.apply( [], Object.values( availables ) ).map( campaignCategory => campaignCategory.name ).filter(( v, i, a ) => a.indexOf( v ) === i );
            }
            this.searchedBrands = this.brands.sort( (a, b) => ( a > b ) ? 1 : ( a < b ) ? -1 : 0 );
            this.handleProductCategory( [data[1], data[2]] );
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

    searchBrand( event: any ) {
        this.searchedBrands = this.brands.filter( brand => brand.toLowerCase().includes( event.target.value.toLowerCase() ) );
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
        this.minPrice = document.getElementById( "min-price-input" ) ? document.getElementById( "min-price-input" )['value'] : this.minPrice;
        this.maxPrice = document.getElementById( "max-price-input" )? document.getElementById( "max-price-input" )['value'] : this.maxPrice;
        const filterRequest = this.getFilterRequest();
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: filterRequest,
          queryParamsHandling: 'merge',
          replaceUrl: true
        });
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
    
    private getFilterRequest(): FilterRequest {
        const filterRequest = new FilterRequest(null, null, null, null);
        if (this.selectedBrand !== ALL) {
            filterRequest.brand = this.selectedBrand;
        }
        const checkedCategories = this.productCategories.filter(category => category.checked);
        if (checkedCategories.length > 0 && checkedCategories[0].id !== 0) {
            filterRequest.categories = checkedCategories.map(categoryChecked => categoryChecked.categoryName).join(commaJoining);
        }
        const minPriceValue = Number.parseInt(this.minPrice);
        if (this.minPrice !== '0' && !Number.isNaN(minPriceValue)) {
            filterRequest.minPrice = minPriceValue;
        }
        const maxPriceValue = Number.parseInt(this.maxPrice);
        if (this.maxPrice !== '0' && !Number.isNaN(maxPriceValue)) {
            filterRequest.maxPrice = maxPriceValue;
        }
        return filterRequest;
    }

    private setShowCategoryAndPrice() {
        if (!this.selectedCampaignCategoryType ) {
            this.setForAllCategory();
        } else  if (this.selectedCampaignCategoryType !== "ECOMMERCE") {
                this.showCategoryAndPrice = false;
        } else if ( this.selectedBrand === ALL) {
            this.showCategoryAndPrice = false;
        } else {
            this.showCategoryAndPrice = true;
        }
    }

    private setForAllCategory() {
        if ( !this.ecommerceBrands ) {
            this.showCategoryAndPrice = true;
        } else if (this.ecommerceBrands.find(ecommerceBrand => ecommerceBrand === this.selectedBrand)) {
            this.showCategoryAndPrice = true;
        } else {
            this.showCategoryAndPrice = false;
        }
    }
}
