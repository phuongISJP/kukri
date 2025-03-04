import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { AlertsService, CampaignService, ItemGroup, ProductFeed} from '../../../shared';
import { CreativeService, Item, status,  } from 'src/app/shared';


@Component({
    templateUrl: './product-feed-list.component.html',
    styleUrls: ['../product-feed.component.scss']
})

export class ProductFeedListComponent implements OnInit {

    constructor(
        protected route: ActivatedRoute,
        private formBuilder: UntypedFormBuilder,
        private creativeService: CreativeService,
        private campaignService: CampaignService,
        private alertsService: AlertsService
    ) { }

    get productFeedNameControl() {
        return this.editProductFeedForm.get( 'productFeedName' ) as UntypedFormControl;
    }
    get descriptionControl() {
        return this.editProductFeedForm.get( 'description' ) as UntypedFormControl;
    }
    get fileNameControl() {
        return this.editProductFeedForm.get( 'fileName' ) as UntypedFormControl;
    }
    campaignId: number;
    productFeedList: ProductFeed[] = [];
    fileNameForSelector: ItemGroup[] = [];
    selectedFileName = new ItemGroup();
    editProductFeedForm: UntypedFormGroup;
    campaignName: string;
    isLoading = false;
    errorMessage = 'Update failed: Nothing has been updated';
    successMessage = 'Update successful';

    protected readonly status = status;

    ngOnInit(): void {
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter.campaignId;
            }
        );
        this.loadCampaignName();
        this.loadProductFeedList();
        this.initEditForm();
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

    initEditForm() {
        this.editProductFeedForm = this.formBuilder.group( {
            productFeedName: new UntypedFormControl( '', Validators.required ),
            description: new UntypedFormControl( ''),
            fileName: new UntypedFormControl( '', Validators.required)
        } );
    }

    onFileNameChanged(selectedFileName: ItemGroup, productFeed: ProductFeed) {
        this.selectedFileName = selectedFileName;
        productFeed.fileName = selectedFileName.name;
    }

    saveProductFeedDetails(i: number) {
        this.isLoading = true;
        this.creativeService.updateProductFeed(this.productFeedList[i], this.campaignId).subscribe(
            () => {
                this.productFeedList[i].isEnableEdit = !this.productFeedList[i].isEnableEdit;
                this.isLoading = false;
                this.removeHiddenClass(i);
                this.alertsService.showSuccess(this.successMessage);
            }, error => {
                this.alertsService.showError(this.errorMessage);
                this.isLoading = false;
            });
    }

    removeHiddenClass(i: number) {
        const btnEdits = document.querySelectorAll('.btn-action');
        btnEdits.forEach((btnAction, index) => {
            if (index !== i) {
                btnAction.classList.remove('hidden');
            }
        });
    }

    addHiddenClass(i: number) {
        const btnEdits = document.querySelectorAll('.btn-action');
        btnEdits.forEach((btnAction, index) => {
            if (index !== i) {
                btnAction.classList.add('hidden');
            }
        });
    }

    onChangeStatus(productFeed: ProductFeed) {
        this.isLoading = true;
        let statusChanged: string ;
        if (productFeed.status === status.activate) {
            statusChanged = status.deactivate;
        } else {
            statusChanged = status.activate;
        }
        this.creativeService.updateCreativeStatus([productFeed.creativeId], this.campaignId,
            statusChanged).subscribe(
            () => {
                this.isLoading = false;
                productFeed.status = statusChanged;
            }, error => {this.isLoading = false; }
        );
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
