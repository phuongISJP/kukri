import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductFeed } from '../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../shared/services';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'show-product-feed.component.html'
})

export class ShowProductFeedComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
    campaignId: number;
    productFeedUrl: string;

    constructor( private route: ActivatedRoute, private creativeService: CreativeService, private siteService: SiteService, private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;
        
        this.creativeService.getProductFeedUrl(this.siteService.getCurrentSiteId(), Number( this.campaignId ))
            .subscribe(( productFeed: ProductFeed ) => {
                this.productFeedUrl = productFeed.baseUrl
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }
    
    onCopy( isCopied: boolean ) {
        this.isFailed = false;
        this.isCopied = false;

        if ( isCopied ) {
            this.isCopied = true;
        } else {
            this.isFailed = true;
        }
    }
}