import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ItemGroup, ProductFeed, CreativeService, Item, status, CampaignService, AlertsService } from '../../../shared';
import { error } from 'console';

@Component({
    templateUrl: './add-product-feed.component.html',
    styleUrls: ['../product-feed.component.scss']
})
export class AddProductFeedComponent implements OnInit {

    campaignId: number;
    productFeedList: ProductFeed[];
    fileNameForSelector: ItemGroup[] = [];
    selectedFileName = new ItemGroup();
    productFeed = new ProductFeed(0, '', '', '' , status.deactivate);
    campaignName: string;
    isLoading = false;
    errorMessage = 'Insert failed: Nothing has been insterted';
    successMessage = 'Insert successful';

    constructor(
        protected route: ActivatedRoute,
        private creativeService: CreativeService,
        private campaignService: CampaignService,
        private alertsService: AlertsService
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
        this.creativeService.getProductFeedFileNames(this.campaignId).subscribe(
            (fileNames) => {
                fileNames.forEach((fileName) => {
                    this.fileNameForSelector.push(new ItemGroup(
                        fileName, fileName));
                });
            });
    }

    onFileNameChanged(selectedFileName: ItemGroup, productFeed: ProductFeed) {
        this.selectedFileName = selectedFileName;
        productFeed.fileName = selectedFileName.name;
    }

    saveProductFeedDetails(productFeed: ProductFeed) {
        this.isLoading = true;
        this.creativeService.insertProductFeed(this.campaignId, productFeed.name, productFeed.description, productFeed.fileName)
            .subscribe(() => {
                productFeed.status = status.deactivate;
                this.productFeedList.push(productFeed);
                this.productFeed = new ProductFeed(0, '', '', '', status.deactivate);
                this.isLoading = false;
                this.alertsService.showSuccess(this.successMessage);
            }, error => {
                this.isLoading = false;
                this.alertsService.showError(this.errorMessage);
            });
    }

    getSelectedFileName(fileName: string): Item {
        return new Item(fileName);
    }
}
