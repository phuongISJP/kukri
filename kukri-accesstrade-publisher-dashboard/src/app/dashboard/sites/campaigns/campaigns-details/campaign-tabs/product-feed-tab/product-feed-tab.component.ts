import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Campaign, CreativeService, ProductFeed, SiteService} from '../../../../../../shared';
import { MatDialog } from "@angular/material/dialog";
import {
    ProductFeedDetailModalComponent
} from "./product-feed-detail-modal/product-feed-detail-modal.component";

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
        private dialog: MatDialog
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

    openDetail(productFeed: ProductFeed) {
        const isMobile = window.innerWidth < 768;
        this.dialog.open(ProductFeedDetailModalComponent, {
            data: productFeed,
            width: '800px',
            maxWidth: isMobile ? '100vw' : '90vw',
            height: isMobile ? '100%' : 'auto',
        });
    }
}
