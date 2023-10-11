import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { ItemGroup, ProductFeed } from '../../../shared/models';
import { Item, status } from 'src/app/shared';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
    templateUrl: './product-feed-list.component.html',
    styleUrls: ['../product-feed.component.scss']
})

export class ProductFeedListComponent implements OnInit {
    campaignId: number;
    isLoading: boolean;
    isEnableEdit = false;
    productFeedList: ProductFeed[];
    fileNameForSelector: ItemGroup[] = [];
    selectedFileName = new ItemGroup();
    editProductFeedForm: FormGroup;

    constructor(protected route: ActivatedRoute, private formBuilder: FormBuilder) { }

    ngOnInit(): void {
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter['campaignId'];
            }
        );
        this.loadProductFeedList();
        this.initFileNames();
        this.initEditForm();
    }

    get productFeedNameControl() {
        return this.editProductFeedForm.get( 'productFeedName' ) as FormControl;
    }
    get descriptionControl() {
        return this.editProductFeedForm.get( 'description' ) as FormControl;
    }
    get fileNameControl() {
        return this.editProductFeedForm.get( 'fileName' ) as FormControl;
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

    initEditForm() {
        this.editProductFeedForm = this.formBuilder.group( {
            productFeedName: new FormControl( '', Validators.required ),
            description: new FormControl( ''),
            fileName: new FormControl( '', Validators.required)
        } );
    }

    onFileNameChanged(selectedFileName: ItemGroup, productFeed: ProductFeed) {
        this.selectedFileName = selectedFileName;
        productFeed.fileName = selectedFileName.name;
    }

    saveProductFeedDetails(i: number) {
        this.productFeedList[i].fileName = this.selectedFileName.name;
        this.productFeedList[i].isEnableEdit = !this.productFeedList[i].isEnableEdit;
        this.removeHiddenClass(i);

    }

    removeHiddenClass(i: number) {
        const btnEdits = document.querySelectorAll('.btn-action');
        btnEdits.forEach((btnAction, index) => {
            if (index !== i) {
                btnAction.classList.remove('hidden');
            }
        })
    }

    addHiddenClass(i: number) {
        const btnEdits = document.querySelectorAll('.btn-action');
        btnEdits.forEach((btnAction, index) => {
            if (index !== i) {
                btnAction.classList.add('hidden');
            }
        })
    }

    onChangeStatus(productFeed: ProductFeed) {
        if (productFeed.status === status.activate) {
            productFeed.status = status.deactivate;
        } else {
            productFeed.status = status.activate;
        }
    }

    getSelectedFileName(fileName: string): Item {
        return new Item(fileName);
    }

    edit(i: number) {
        this.productFeedNameControl.setValue(this.productFeedList[i].name);
        this.descriptionControl.setValue(this.productFeedList[i].description);
        this.fileNameControl.setValue(this.productFeedList[i].fileName);
        this.productFeedList[i].isEnableEdit = !this.productFeedList[i].isEnableEdit;
        this.addHiddenClass(i);
    }

    undoProductFeed(i: number) {
        this.productFeedList[i].name = this.productFeedNameControl.value;
        this.productFeedList[i].description = this.descriptionControl.value;
        this.productFeedList[i].fileName = this.fileNameControl.value;
        this.productFeedList[i].isEnableEdit = false;
        this.removeHiddenClass(i);
    }
}
