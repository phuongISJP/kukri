import {
    Component,
    Input,
    OnInit,
    ViewEncapsulation
} from '@angular/core';
import { Campaign, ProductFeed } from '../../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../../shared/services';

@Component({
    selector: 'app-product-feed-tab',
    templateUrl: './product-feed-tab.component.html',
    styleUrls: [ './product-feed-tab.component.css' ],
    encapsulation: ViewEncapsulation.None
})
export class ProductFeedTabComponent implements OnInit {
    @Input() campaign: Campaign;

    isLoading: boolean = false;
    alertFailSwitch: boolean;
    campaignId: number;
    productFeedUrl: string = '';
    alertCopiedSwitch: boolean;

    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.campaignId = this.campaign.id;
        this.creativeService.getProductFeedUrl( this.siteService.getCurrentSiteId(), this.campaignId ).subscribe(
            ( productFeed: ProductFeed ) => {
                this.productFeedUrl = productFeed.baseUrl;
                this.isLoading = false;
            }, error => {
                this.showFailedAlert();
                this.isLoading = false;
            });
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    onCopyLink( isCopied: boolean ){
        if ( isCopied ) {
            this.alertCopiedSwitch = !this.alertCopiedSwitch;
        } else {
            this.showFailedAlert();
        }
    }
}
