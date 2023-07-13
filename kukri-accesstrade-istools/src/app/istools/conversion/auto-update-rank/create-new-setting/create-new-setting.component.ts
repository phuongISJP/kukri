import {Component, OnInit} from '@angular/core';
import {
    AutoUpdateConversionRankCreatePayload,
    autoUpdateRankPopup,
    AutoUpdateRankService,
    calculationType,
    CampaignService,
    conversionUpdateRankSettingTableHeader,
    CountryService,
    DateRangePickerService, hasRankSettingError, isRangesOverlap,
    LocalizationService,
    maxOneYearPeriod,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    RankSetting, reportColumnType,
    ResponseStatusCodes,
    StaffAccountService, STRING_EMPTY,
} from '../../../../shared';
import {
    FormArray,
    FormBuilder,
    FormControl,
    FormGroup,
    Validators,
} from '@angular/forms';
import {BaseUpdateComponent} from '../../base-update.component';
import {MatDialogRef} from '@angular/material/dialog';
import {MatCheckboxChange} from '@angular/material/checkbox';
import number = reportColumnType.number;
import string = reportColumnType.string;

@Component({
    selector: 'app-create-new-setting',
    templateUrl: './create-new-setting.component.html',
    styleUrls: ['./create-new-setting.component.scss'],
})
export class CreateNewSettingComponent extends BaseUpdateComponent implements OnInit {
    createForm: FormGroup;
    payload: any;
    selectedStatus: string[] = [];
    maxSettingItems = 20;
    displayColumns = [
        conversionUpdateRankSettingTableHeader.greaterThanEqual,
        conversionUpdateRankSettingTableHeader.lessThan,
        conversionUpdateRankSettingTableHeader.rank,
        conversionUpdateRankSettingTableHeader.actions,
    ];
    formControlNames = ['greaterThanEqual', 'lessThan', 'rank'];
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
        protected autoUpdateRankService: AutoUpdateRankService,
        private dialogRef: MatDialogRef<CreateNewSettingComponent>
    ) {
        super(
            campaignService,
            countryService,
            momentService,
            monthlyClosureService,
            permissionService,
            localizationService,
            staffAccountService,
            dateRangePickerService
        );
    }

    ngOnInit(): void {
        this.init();
        this.initForm();
        this.initConditions();
        this.initDateRangePicker(
            this.conditions.fromDate,
            this.conditions.toDate,
            maxOneYearPeriod
        );
        this.settingLevels.valueChanges.subscribe((values) => {
            const rankValues = values.map((value) => Number(value.rank));
            rankValues.forEach((value, index) => {
                if (rankValues.indexOf(value) !== index && value > 0) {
                    this.isDuplicateRank = true;
                    this.settingLevels
                        .at(index)
                        .get('rank')
                        .setErrors({duplicateRank: true});
                } else {
                    this.isDuplicateRank = false;
                }
            });

            const lessThanValues = values.map((value) => value.lessThan);
            const greaterThanEqualValues = values.map((value) => value.greaterThanEqual);
            const settingRanges = [];
            lessThanValues.forEach((value, index) => {
                const greaterThan = greaterThanEqualValues[index];
                if (!hasRankSettingError(this.settingLevels.at(index)) &&
                    STRING_EMPTY !== value && Number(value) <= Number(greaterThan)) {
                    this.isLessThanGreaterThanEqualValid = true;
                    this.settingLevels
                        .at(index)
                        .setErrors({lessThanGreaterThanEqual: true});
                } else if (STRING_EMPTY !== greaterThan) {
                    const maximum = value ? Number(value) : Infinity;
                    const minimum = Number(greaterThan);
                    const settingRange = {minimum, maximum};
                    if (isRangesOverlap(settingRange, settingRanges)) {
                        this.settingLevels
                            .at(index)
                            .setErrors({rangeOverlapping: true});
                    }
                    settingRanges.push(settingRange);
                }
            });
        });
    }

    initConditions(): void {
        this.conditions.fromDate = this.momentService.formatDate(this.momentService.getMomentStartDateOfThisMonth());
        this.conditions.toDate = this.momentService.getDateToday();
    }

    initDateRangePicker(fromDate: string, toDate: string, maxPeriod: number): void {
        this.dateRangePicker = this.dateRangePickerService
            .generateDateRangePickerCreateConversionRankSettingOptions(fromDate, toDate, maxPeriod);
    }

    handleCreate() {
        this.createForm.markAllAsTouched();
        this.preparePayload();
        this.isLoading = true;
        this.autoUpdateRankService
            .createConversionRankSettings(this.payload, this.findZoneId())
            .subscribe(
                (responseStatus: number) => {
                    this.isLoading = false;
                    if (responseStatus === ResponseStatusCodes.ok) {
                        this.setInFormationPopupConfiguration(
                            autoUpdateRankPopup.createSuccessTitle,
                            autoUpdateRankPopup.createSuccessMessage
                        );
                        this.initForm();
                    } else {
                        this.setInFormationPopupConfiguration(
                            autoUpdateRankPopup.createFailTitle,
                            autoUpdateRankPopup.createFailMessage
                        );
                    }
                },
                (error: Response) => {
                    this.isLoading = false;
                    this.setInFormationPopupConfiguration(
                        autoUpdateRankPopup.createFailTitle,
                        autoUpdateRankPopup.createFailMessage
                    );
                }
            );
    }

    onInputChange($event: Event, index: number, formControlName: string) {
        const formGroup = this.settingLevels.at(index);
        const nextRankSetting = this.settingLevels.at(index + 1);
        if (formControlName === 'lessThan' && nextRankSetting) {
            const currentLessThan = formGroup.value.lessThan;
            const nextLessThan = nextRankSetting.value.lessThan;

            if (STRING_EMPTY !== currentLessThan && STRING_EMPTY !== nextLessThan) {
                if (Number(currentLessThan) <= Number(nextLessThan)) {
                    this.settingLevels.controls[index + 1].get('greaterThanEqual').setValue(Number(currentLessThan));
                } else if (!this.settingLevels
                    .at(index)
                    .get('lessThan').errors) {
                    this.settingLevels
                        .at(index)
                        .get('lessThan')
                        .setErrors({invalidLessThan: true});
                }
            }

        }
        formGroup.markAsDirty();
    }

    initForm() {
        this.createForm = this.formBuilder.group({
            targetPublisherId: new FormControl([]),
            campaignId: new FormControl([], [Validators.required]),
            categoryId: new FormControl(),
            calculationType: new FormControl(calculationType.NUMBER_OF_CONVERSIONS, [
                Validators.required,
            ]),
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
                }),
            ]),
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
    }


    createCancelConfirmConfig() {
        this.isShowConfirmPopup = true;
        this.confirmPopupConfiguration.title = this.localizationService.localize(autoUpdateRankPopup.confirmCancelTitle);
        this.confirmPopupConfiguration.message = this.localizationService
            .localize(autoUpdateRankPopup.confirmCancelCreateMessage);
        this.confirmPopupConfiguration.actionCancellationButtonName = this.localizationService.localize(autoUpdateRankPopup.cancelButton);
        this.confirmPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize(autoUpdateRankPopup.confirmButton);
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
            const previousLessThanValue = Number(this.settingLevels.controls[index].get('lessThan').value);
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

    get campaignIdsControl() {
        return this.createForm.get('campaignId');
    }

    get excludePublisherIdsControl() {
        return this.createForm.get('excludePublisherId');
    }

    get targetPublisherIdsControl() {
        return this.createForm.get('targetPublisherId');
    }

    get resultIdsControl() {
        return this.createForm.get('resultId');
    }

    preparePayload(): void {
        const rankSettings = this.settingLevels.value.map(
            (setting) =>
                new RankSetting(
                    Number(setting.greaterThanEqual),
                    setting.lessThan !== '' ? Number(setting.lessThan) : null,
                    setting.rank
                )
        );
        this.payload = new AutoUpdateConversionRankCreatePayload(
            this.conditions.fromDate,
            this.conditions.toDate,
            this.createForm.value.calculationType,
            rankSettings
        );
        this.payload.productId = this.createForm.value.productId;
        this.payload.categoryId = this.createForm.value.categoryId;
        this.payload.conversionStatuses = this.createForm.value.conversionStatuses;
        this.payload.customerType = this.createForm.value.customerType;

        if (this.campaignIdsControl.value.length > 0) {
            const ids = this.campaignIdsControl.value.split('\n');
            this.payload.campaignIds = ids.map((id) => Number(id));
        }

        if (this.excludePublisherIdsControl.value.length > 0) {
            const ids = this.excludePublisherIdsControl.value.split('\n');
            this.payload.excludedPublisherIds = ids.map((id) => Number(id));
        }

        if (this.targetPublisherIdsControl.value.length > 0) {
            const ids = this.targetPublisherIdsControl.value.split('\n');
            this.payload.targetPublisherIds = ids.map((id) => Number(id));
        }

        if (this.resultIdsControl.value.length > 0) {
            const ids = this.resultIdsControl.value.split('\n');
            this.payload.resultIds = ids.map((id) => Number(id));
        }
    }
}
