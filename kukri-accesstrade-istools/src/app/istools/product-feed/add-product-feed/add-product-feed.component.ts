import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ItemGroup, ProductFeed, CreativeService, Item, status } from '../../../shared';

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

    constructor(
        protected route: ActivatedRoute,
        private creativeService: CreativeService,
    ) { }

    ngOnInit(): void {
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter.campaignId;
            }
        );
        this.loadProductFeedList();
        this.initFileNames();
    }

    loadProductFeedList() {
        this.productFeedList = [
            new ProductFeed('fashion', 'Nulla vitae dolor neque.', 'filename01.csv', status.activate),
            new ProductFeed('Hobbies', 'Suspendisse aliquam magna quis posuere scelerisque.', 'filename02.csv', status.activate),
            new ProductFeed('Gadget', 'Donec eu mollis ex. Aliquam ante velit, consectetur eget odio ac', 'filename03.csv', status.activate),
            new ProductFeed('Beauty & Health', 'Aenean efficitur hendrerit lectus, vitae convallis sem fermentum sed', 'filename04.csv', status.activate),
            new ProductFeed('Food', 'Nunc lacinia eget lorem eget gravida', 'filename05.csv', status.activate)
        ];
    }

    initFileNames() {
        this.fileNameForSelector = [
            new ItemGroup('filename01.csv', 'filename01.csv'),
            new ItemGroup('filename02.csv', 'filename02.csv'),
            new ItemGroup('filename03.csv', 'filename03.csv'),
            new ItemGroup('filename04.csv', 'filename04.csv'),
            new ItemGroup('filename05.csv', 'filename05.csv'),
            new ItemGroup('filename06.csv', 'filename06.csv')
        ];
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
