import { Component } from '@angular/core';
import { ProductFeed } from '../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../shared/services';

@Component( {
    templateUrl: 'show-product-feed.component.html'
})

export class ShowProductFeedComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    alertCopiedSwitch: boolean;
    campaignId: number;
    productFeedUrl: string;
    alertSwitch: boolean = true;

    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        
        this.creativeService.getProductFeedUrl(this.siteService.getCurrentSiteId(), Number( this.campaignId ))
            .subscribe(( productFeed: ProductFeed ) => {
                this.productFeedUrl = productFeed.baseUrl;
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }
    
    onCopy( isCopied: boolean ) {
        this.alertSwitch = !this.alertSwitch;

        if ( isCopied ) {
            this.showCopiedAlert();
        } else {
            this.showFailedAlert();
        }
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private showCopiedAlert(){
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }
}