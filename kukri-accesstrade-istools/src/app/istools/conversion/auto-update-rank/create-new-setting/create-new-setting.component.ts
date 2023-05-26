import {Component, OnInit} from "@angular/core";
import {
    autoUpdateRankPopup,
    calculationType,
    CampaignService,
    conversionUpdateRankSettingTableHeader,
    CountryService,
    DateRangePickerService,
    LocalizationService,
    maxOneYearPeriod,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService
} from "../../../../shared";
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {BaseUpdateComponent} from "../../base-update.component";
import {MatDialogRef} from "@angular/material/dialog";
import {MatCheckboxChange} from "@angular/material/checkbox";
import {TAB} from "@angular/cdk/keycodes";

@Component({
    selector: "app-create-new-setting",
    templateUrl: "./create-new-setting.component.html",
    styleUrls: ["./create-new-setting.component.scss"],
})
export class CreateNewSettingComponent extends BaseUpdateComponent implements OnInit {
    createForm: FormGroup;
    payload: any;
    selectedStatus: string[] = [];
    maxSettingItems: number = 20;
    displayColumns = [
        conversionUpdateRankSettingTableHeader.greaterThanEqual,
        conversionUpdateRankSettingTableHeader.lessThan,
        conversionUpdateRankSettingTableHeader.rank,
        conversionUpdateRankSettingTableHeader.actions
    ]
    formControlNames = [
        'greaterThanEqual',
        'lessThan',
        'rank',
    ]
    tempValues = [];
    isDuplicateRank = false;
    dateRangePicker: any;
    isLessThanGreaterThanEqualValid = false;

    constructor(
        protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected momentService: MomentService,
        protected monthlyClosureService: MonthlyClosureService,
        protected permissionService: PermissionService,
        protected localizationService: LocalizationService,
        protected staffAccountService: StaffAccountService,
        protected dateRangePickerService: DateRangePickerService,
        protected formBuilder: FormBuilder,
        private dialogRef: MatDialogRef<CreateNewSettingComponent>,
    ) {
        super(campaignService, countryService, momentService, monthlyClosureService, permissionService, localizationService, staffAccountService, dateRangePickerService);
    }

    ngOnInit(): void {
        this.initForm();
        this.initConditions();
        this.initDateRangePicker(this.payload.fromDate, this.payload.toDate, maxOneYearPeriod);
        this.settingLevels.valueChanges.subscribe((values) => {
            const rankValues = values.map((value) => Number(value.rank));
            // this.isDuplicateRank = rankValues.some((value, index) => rankValues.indexOf(value) !== index && value > 0);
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
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate(this.momentService.getMomentStartDateOfThisMonth());
        let toDate: string = this.momentService.getDateToday();
        this.payload = {
            fromDate: fromDate,
            toDate: toDate,
        }
    }

    initDateRangePicker(fromDate: string, toDate: string, maxPeriod: number): void {
        this.dateRangePicker = this.dateRangePickerService.generateDateRangePickerCreateConversionRankSettingOptions(fromDate, toDate, maxPeriod);
    }

    handleCreate() {
        this.createForm.markAllAsTouched();
        console.log(this.createForm.value);
    }

    onInputChange($event: Event, index: number) {
        const formGroup = this.settingLevels.at(index);
        formGroup.markAsDirty();
    }

    initForm() {
        this.createForm = this.formBuilder.group({
            targetPublisherId: new FormControl([]),
            campaignId: new FormControl([], [Validators.required]),
            categoryId: new FormControl(),
            calculationType: new FormControl(calculationType.NUMBER_OF_CONVERSIONS, [Validators.required]),
            resultId: new FormControl([]),
            excludePublisherId: new FormControl([]),
            productId: new FormControl(),
            customerType: new FormControl(),
            conversionStatuses: new FormControl([]),
            settingLevels: this.formBuilder.array([
                this.formBuilder.group({
                    greaterThanEqual: new FormControl(0, [Validators.required]),
                    lessThan: new FormControl(''),
                    rank: new FormControl(5, [Validators.required, Validators.min(5)]),
                })
            ])
        });
    }

    get settingLevels() {
        return this.createForm.get('settingLevels') as FormArray;
    }

    close() {
        this.dialogRef.close(false);
    }

    handleCancel() {
        if (this.createForm.dirty) {
            this.createCancelConfirmConfig();
        } else {
            this.close();
        }
    }

    confirmProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowConfirmPopup = false;
            this.close();
        } else {
            this.isShowConfirmPopup = false;
        }
    };


    createCancelConfirmConfig() {
        this.isShowConfirmPopup = true;
        this.confirmPopupConfiguration.title = this.localizationService.localize("Confirm Cancel");
        this.confirmPopupConfiguration.message = this.localizationService.localize("Are you sure you want to cancel adding conversion rank setting?");
        this.confirmPopupConfiguration.actionCancellationButtonName = this.localizationService.localize("No");
        this.confirmPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize("Yes");
        this.confirmPopupConfiguration.actionConfirmationButtonClass = autoUpdateRankPopup.xsW30;
        this.confirmPopupConfiguration.isActionConfirmationButtonLeft = autoUpdateRankPopup.isActionConfirmationButtonLeft;
    }

    selectConversionStatus($event: MatCheckboxChange, value) {
        if ($event.checked) {
            this.selectedStatus.push(value);
        } else {
            this.selectedStatus = this.selectedStatus.filter(item => item !== value);
        }
        this.createForm.get('conversionStatuses').setValue(this.selectedStatus);
    }

    addControl(index?: number) {
        if (this.settingLevels.length <= this.maxSettingItems) {
            const previousLessThanValue = Number(this.settingLevels.controls[index].get('lessThan').value)
            const control = this.formBuilder.group({
                greaterThanEqual: new FormControl(previousLessThanValue || 0, [Validators.required]),
                lessThan: new FormControl(''),
                rank: new FormControl('', [Validators.required, Validators.min(5)]),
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

}