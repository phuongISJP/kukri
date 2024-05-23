import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ItemGroup, ProductFeed, CreativeService, Item, status, CampaignService } from '../../../shared';

@Component({
    templateUrl: './add-product-feed.component.html',
    styleUrls: ['../product-feed.component.scss']
})
export class AddProductFeedComponent implements OnInit {

    campaignId: number;
    productFeedList: ProductFeed[];
    fileNameForSelector: ItemGroup[] = [];
    selectedFileName = new ItemGroup();
    productFeed = new ProductFeed('', '', '' , status.deactivate);
    campaignName: string;

    constructor(
        protected route: ActivatedRoute,
        private creativeService: CreativeService,
        private campaignService: CampaignService,
    ) { }

    ngOnInit(): void {
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter.campaignId;
            }
        );
        this.loadCampaignName();
        this.loadProductFeedList();
    }

    loadCampaignName() {
        this.campaignService.getCampaignName( this.campaignId ).subscribe(
            ( campaignName: string ) => {
                this.campaignName = campaignName;
            }
        );
    }

    loadProductFeedList() {
        this.creativeService.getProductFeeds(this.campaignId).subscribe(
            (productFeeds) => {
                this.productFeedList = productFeeds;
                this.initFileNames();
            });
    }

    initFileNames() {
        this.productFeedList.forEach(productFeed => {
            this.fileNameForSelector.push(new ItemGroup(
                productFeed.fileName, productFeed.fileName));
        });
    }

    onFileNameChanged(selectedFileName: ItemGroup, productFeed: ProductFeed) {
        this.selectedFileName = selectedFileName;
        productFeed.fileName = selectedFileName.name;
    }

    saveProductFeedDetails(productFeed: ProductFeed) {
        this.creativeService.insertProductFeed(this.campaignId, productFeed.name, productFeed.description, productFeed.fileName)
            .subscribe(() => {
                productFeed.status = status.deactivate;
                this.productFeedList.push(productFeed);
                this.productFeed = new ProductFeed('', '', '', status.deactivate);
            });
    }

    getSelectedFileName(fileName: string): Item {
        return new Item(fileName);
    }
}
