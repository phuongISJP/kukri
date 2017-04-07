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
    campaignId: number;
    productFeedUrl: string;

    constructor( private route: ActivatedRoute, private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.creativeService.getProductFeedUrl(this.siteService.getCurrentSiteId(), Number( this.campaignId ))
            .subscribe(( productFeed: ProductFeed ) => {
                this.productFeedUrl = productFeed.baseUrl
                this.isLoading = false;
            }, error => {
                this.isLoading = false;
            });
    }
    
    copyMessage() {
        alert("Copy Success");
    }
}