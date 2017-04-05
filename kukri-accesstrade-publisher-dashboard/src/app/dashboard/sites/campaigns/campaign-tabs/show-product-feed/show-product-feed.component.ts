import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductFeed, ProductCategory } from '../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../shared/services';

@Component( {
    templateUrl: 'show-product-feed.component.html'
})

export class ShowProductFeedComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isProductCategory: boolean = false;
    campaignId: number;
    productFeedUrl: string;
    productFeedBaseUrl: string;
    productCategory1: number;
    productCategory2: number;
    productCategory3: number;
    productCategoryArray1: ProductCategory[];
    productCategoryArray2: ProductCategory[];
    productCategoryArray3: ProductCategory[];

    constructor( private route: ActivatedRoute, private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.creativeService.getProductFeedUrl(this.siteService.getCurrentSiteId(), Number( this.campaignId ))
            .subscribe(( productFeed: ProductFeed ) => {
                this.productFeedBaseUrl = productFeed.baseUrl;
                this.productFeedUrl = productFeed.baseUrl
                this.setProductCateogries(productFeed.categories);
                this.isLoading = false;
            }, error => {
                this.isLoading = false;
            });
    }
    
    onChangeProductCategory1(index: number) {
        this.productCategoryArray2 = this.productCategoryArray1[index].subCategories;
        this.productCategoryArray3 = this.productCategoryArray2[0].subCategories;
        this.productCategory1 = this.productCategoryArray1[index].id;
        if (this.productCategoryArray2.length > 0) {
            this.productCategory2 = this.productCategoryArray2[0].id;
        }
        if (this.productCategoryArray3.length > 0) {
            this.productCategory3 = this.productCategoryArray3[0].id;
        }
        
        this.setProductFeedUrlWithCategory();
    }
    
    onChangeProductCategory2(index: number) {
        this.productCategoryArray3 = this.productCategoryArray2[index].subCategories;
        this.productCategory2 = this.productCategoryArray2[index].id;
        if (this.productCategoryArray3.length > 0) {
            this.productCategory3 = this.productCategoryArray3[0].id;
        }
        this.setProductFeedUrlWithCategory();
    }
    
    onChangeProductCategory3(index: number) {
        this.productCategory3 = this.productCategoryArray3[index].id;
        this.setProductFeedUrlWithCategory();
    }
    
    setProductCateogries(productCategories: ProductCategory[]) {
        if (productCategories.length == 0) {
            return;
        } else {
            this.productCategoryArray1 = productCategories;
            this.productCategory1 = this.productCategoryArray1[0].id;
        }
        if (this.productCategoryArray1.length > 0) {
            this.productCategoryArray2 = this.productCategoryArray1[0].subCategories;
            this.productCategory2 = this.productCategoryArray2[0].id;
        }
        if (this.productCategoryArray2.length > 0) {
            this.productCategoryArray3 = this.productCategoryArray2[0].subCategories;
            this.productCategory3 = this.productCategoryArray3[0].id;
        }
        this.setProductFeedUrlWithCategory();
        this.isProductCategory = true;
    }
    
    setProductFeedUrlWithCategory() {
        let baseUrl = this.productFeedBaseUrl;
        baseUrl += "?category1=" + String(this.productCategory1);
        if (this.productCategoryArray2.length > 0) {
            baseUrl += "&category2=" + String(this.productCategory2);
        }
        if (this.productCategoryArray3.length > 0) {
            baseUrl += "&category3=" + String(this.productCategory3);
        }
        this.productFeedUrl = baseUrl;
    }
    
    copyMessage() {
        alert("Copy Success");
    }
}