import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Campaign, CreativeService, ProductFeed, SiteService} from '../../../../../../shared';

@Component({
    selector: 'app-product-feed-tab',
    templateUrl: './product-feed-tab.component.html',
    styleUrls: ['./product-feed-tab.component.css']
})
export class ProductFeedTabComponent implements OnInit {
    @Input() campaign: Campaign;
    @Output() clickProductFeedDetail = new EventEmitter();

    isLoading: boolean = false;
    alertFailSwitch: boolean;
    campaignId: number;
    productFeedUrl: string = '';
    alertCopiedSwitch: boolean;
    productFeeds: ProductFeed[] = [];
    isFailed: boolean = false;

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService,
    ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.campaignId = this.campaign.id;
        this.creativeService.getProductFeeds(this.siteService.getCurrentSiteId(), this.campaignId).subscribe({
            next: (productFeeds: ProductFeed[]) => {
                this.isLoading = false;
                this.productFeeds = productFeeds;
            },
            error: (error) => {
                this.isFailed = true;
                this.isLoading = false;
            }
        });
    }

    private showFailedAlert() {
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    onCopyLink(isCopied: boolean) {
        if (isCopied) {
            this.alertCopiedSwitch = !this.alertCopiedSwitch;
        } else {
            this.showFailedAlert();
        }
    }

    navigateDetail(productFeed: ProductFeed) {
        this.creativeService.setProductFeed(productFeed);
    }
}
