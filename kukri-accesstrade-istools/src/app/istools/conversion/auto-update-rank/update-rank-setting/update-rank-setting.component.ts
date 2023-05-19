import {Component, OnInit} from "@angular/core";
import {
    autoUpdateRankPopup,
    conversionUpdateRankSettingTableHeader, EXCLUDE_PUBLISHER_IDS_PATH,
    LocalizationService,
    PopupConfiguration, TARGET_PUBLISHER_IDS_PATH
} from "../../../../shared";
import {MatDialogRef} from "@angular/material/dialog";
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: "app-update-rank-setting",
    templateUrl: "./update-rank-setting.component.html",
    styleUrls: ["./update-rank-setting.component.scss"],
})
export class UpdateRankSettingComponent implements OnInit {
    rankSettingDetail = {
        campaignName: "Campaign 1",
        campaignId: "1",
        fromDate: "2021-01-01",
        toDate: "2021-01-31",
        conversionStatus: "Approved",
        targetPublisherIds: [1, 2, 3],
        calculationType: "Number of conversions",
        excludePublisherIds: [4, 5, 6],
        resultId: 112,
        productId: 'good',
        status: 'Active',
        customerType: 'New',
        categoryId: '1',
    }
    confirmPopupConfiguration: PopupConfiguration = new PopupConfiguration();
    displayColumns = [
        conversionUpdateRankSettingTableHeader.greaterThanEqual,
        conversionUpdateRankSettingTableHeader.lessThan,
        conversionUpdateRankSettingTableHeader.rank,
        conversionUpdateRankSettingTableHeader.actions,
    ]

    ACTIVE = 'Active';
    tempValues = [];
    editForm: FormGroup
    isShowConfirmPopup: boolean;
    maxSettingItems: number = 20;
    formControlNames = [
        'greaterThanEqual',
        'lessThan',
        'rank',
    ]
    protected readonly TARGET_PUBLISHER_IDS_PATH = TARGET_PUBLISHER_IDS_PATH;
    protected readonly EXCLUDE_PUBLISHER_IDS_PATH = EXCLUDE_PUBLISHER_IDS_PATH;

    constructor(
        private dialogRef: MatDialogRef<UpdateRankSettingComponent>,
        private localizationService: LocalizationService,
        private formBuilder: FormBuilder,
    ) {
    }

    ngOnInit(): void {
        this.initForm();
    }

    initForm() {
        this.editForm = new FormGroup({
            settingLevels: this.formBuilder.array([
                this.formBuilder.group({
                    greaterThanEqual: new FormControl(0, [Validators.required]),
                    lessThan: new FormControl(''),
                    rank: new FormControl(5, [Validators.required]),
                })
            ])
        })
    }

    get settingLevels() {
        return this.editForm.get('settingLevels') as FormArray;
    }

    addControl(index?: number) {
        if (this.settingLevels.length <= this.maxSettingItems) {
            const previousLessThanValue = Number(this.settingLevels.controls[index].get('lessThan').value)
            const control = this.formBuilder.group({
                greaterThanEqual: new FormControl(previousLessThanValue || 0, [Validators.required]),
                lessThan: new FormControl(''),
                rank: new FormControl(5, [Validators.required]),
            });
            if (this.settingLevels.length > 0) {
                this.settingLevels.controls[this.settingLevels.length - 1].markAsPristine();
                this.tempValues.push(this.settingLevels.controls[this.settingLevels.length - 1].value);
            }
            this.settingLevels.push(control);
        }
    }

    removeControl(index) {
        this.settingLevels.removeAt(index);
        this.tempValues.splice(index, 1);
    }

    cancel() {
        if (this.editForm.dirty) {
            this.createCancelConfirmConfig();
        } else {
            this.dialogRef.close();
        }
    }

    createCancelConfirmConfig() {
        this.isShowConfirmPopup = true;
        this.confirmPopupConfiguration.title = this.localizationService.localize("Confirm Cancel");
        this.confirmPopupConfiguration.message = this.localizationService.localize("Are you sure you want to cancel updating conversion rank setting?");
        this.confirmPopupConfiguration.actionCancellationButtonName = this.localizationService.localize("No");
        this.confirmPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize("Yes");
        this.confirmPopupConfiguration.actionConfirmationButtonClass = autoUpdateRankPopup.xsW30;
        this.confirmPopupConfiguration.isActionConfirmationButtonLeft = autoUpdateRankPopup.isActionConfirmationButtonLeft;
    }

    closePopup() {
        this.dialogRef.close(false);
    }

    navigation(path: any) {

    }

    onInputChange($event: Event, i: number) {

    }

    onTab($event: any, i: number) {

    }

    updateRankSetting() {
        this.dialogRef.close(true);
    }
}