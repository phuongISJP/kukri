import {Component, OnInit} from "@angular/core";
import {
    autoUpdateRankPopup,
    conversionUpdateRankSettingTableHeader, EXCLUDE_PUBLISHER_IDS_PATH,
    LocalizationService,
    PopupConfiguration, TARGET_PUBLISHER_IDS_PATH
} from "../../../../shared";
import {MatDialogRef} from "@angular/material/dialog";
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import Swal from 'sweetalert2';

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
        'isOldRank'
    ]
    protected readonly TARGET_PUBLISHER_IDS_PATH = TARGET_PUBLISHER_IDS_PATH;
    protected readonly EXCLUDE_PUBLISHER_IDS_PATH = EXCLUDE_PUBLISHER_IDS_PATH;
    isDuplicateRank: boolean = false;
    isLessThanGreaterThanEqualValid: boolean = false;
    rankSettingLevelsDetail = [
        {
            greaterThanEqual: 1,
            lessThan: 10,
            rank: 5,
            isOldRank: true,
        },
        {
            greaterThanEqual: 10,
            lessThan: 25,
            rank: 15,
            isOldRank: true,
        },
    ]

    constructor(
        private dialogRef: MatDialogRef<UpdateRankSettingComponent>,
        private localizationService: LocalizationService,
        private formBuilder: FormBuilder,
        private router: Router,
    ) {
    }

    ngOnInit(): void {
        this.initForm();
        this.settingLevels.valueChanges.subscribe((values) => {
            const rankValues = values.map((value) => Number(value.rank));
            rankValues.forEach((value, index) => {
                if (rankValues.indexOf(value) !== index && value > 0) {
                    this.isDuplicateRank = true;
                    this.settingLevels.at(index).get('rank').setErrors({duplicateRank: true});
                } else {
                    this.isDuplicateRank = false;
                }
            });

            const lessThanValues = values.map((value) => Number(value.lessThan));
            const greaterThanEqualValues = values.map((value) => Number(value.greaterThanEqual));
            lessThanValues.forEach((value, index) => {
                if (value && value <= greaterThanEqualValues[index]) {
                    this.isLessThanGreaterThanEqualValid = true;
                    this.settingLevels.at(index).setErrors({lessThanGreaterThanEqual: true});
                }
            });
        });

        this.initSettingLevels();
    }

    initForm() {
        this.editForm = new FormGroup({
            settingLevels: this.formBuilder.array([
                this.formBuilder.group({
                    greaterThanEqual: new FormControl(0, [Validators.required]),
                    lessThan: new FormControl(''),
                    rank: new FormControl(5, [Validators.required]),
                    isOldRank: new FormControl(false)
                })
            ])
        })
    }

    initSettingLevels() {
        this.rankSettingLevelsDetail.forEach((value, index) => {
            const control = this.formBuilder.group({
                greaterThanEqual: new FormControl(value.greaterThanEqual),
                lessThan: new FormControl(value.lessThan),
                rank: new FormControl(value.rank),
                isOldRank: new FormControl(true)
            });
            if (this.settingLevels.length > 0) {
                this.lastSettingLevel.markAsPristine();
                this.tempValues.push(this.settingLevels.controls[this.settingLevels.length - 1].value);
            }
            if (index === 0) {
                this.settingLevels.setControl(index, control);
            } else {
                this.settingLevels.push(control);
            }
        });
        const previousLessThanValue = Number(this.lastSettingLevel.get('lessThan').value)
        this.settingLevels.push(this.formBuilder.group({
            greaterThanEqual: new FormControl(previousLessThanValue || 0, [Validators.required]),
            lessThan: new FormControl(''),
            rank: new FormControl('', [Validators.required]),
            isOldRank: new FormControl(false)
        }))
    }

    get settingLevels() {
        return this.editForm.get('settingLevels') as FormArray;
    }

    get lastSettingLevel() {
        return this.settingLevels.controls[this.settingLevels.length - 1];
    }

    addControl(index?: number) {
        if (this.settingLevels.length <= this.maxSettingItems) {
            const previousLessThanValue = Number(this.settingLevels.controls[index].get('lessThan').value)
            const control = this.formBuilder.group({
                greaterThanEqual: new FormControl(previousLessThanValue || 0, [Validators.required]),
                lessThan: new FormControl(''),
                rank: new FormControl('', [Validators.required, Validators.min(5)]),
                isOldRank: new FormControl(false)
            });
            if (this.settingLevels.length > 0) {
                this.lastSettingLevel.markAsPristine();
                this.tempValues.push(this.lastSettingLevel.value);
            }
            this.settingLevels.push(control);
        }
        console.log(this.settingLevels.value)
    }

    removeControl(index) {
        if(this.settingLevels.at(index).get('isOldRank').value) {
            Swal.fire({
                title: this.localizationService.localize('Are you sure?'),
                text: this.localizationService.localize('You will not be able to recover this!'),
                showCancelButton: true,
                confirmButtonText: this.localizationService.localize('Yes'),
                cancelButtonText: this.localizationService.localize('No'),
                confirmButtonColor: '#4CAF50',
                cancelButtonColor: '#F44336',
                reverseButtons: true,
            }).then((result) => {
                if (result.isConfirmed) {
                    this.settingLevels.removeAt(index);
                    this.tempValues.splice(index, 1);
                }
            });
        } else {
            this.settingLevels.removeAt(index);
            this.tempValues.splice(index, 1);
        }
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

    navigation(path: string) {
        const url = this.router.serializeUrl(
            this.router.createUrlTree([`istools/conversion/auto-update-rank/${path}/${this.rankSettingDetail.campaignId}`])
        );
        window.open('#' + url, '_blank');
    }

    onInputChange($event: Event, i: number) {

    }

    onTab($event: any, i: number) {

    }

    updateRankSetting() {
        this.dialogRef.close(true);
    }
}