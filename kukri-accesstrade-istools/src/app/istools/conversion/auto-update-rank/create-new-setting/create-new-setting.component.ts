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
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup,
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
    createForm: UntypedFormGroup;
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
        protected formBuilder: UntypedFormBuilder,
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
        this.handleRankSettingsChange();
    }

    handleRankSettingsChange() {
        this.settingLevels.valueChanges.subscribe((values) => {
            values = this.settingLevels.getRawValue();
            this.validateRank(values);

            const lessThanValues = values.map((value) => value.lessThan);
            const greaterThanEqualValues = values.map((value) => value.greaterThanEqual);
            const settingRanges = [];
            lessThanValues.forEach((value, index) => {
                const greaterThan = greaterThanEqualValues[index];
                this.validateLessThan(value, index);
                if (!hasRankSettingError(this.settingLevels.at(index)) && value
                    && Number(value) <= Number(greaterThan)) {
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
            const currentLessThan = this.settingLevels.at(index).value.lessThan;
            if (STRING_EMPTY !== currentLessThan) {
                this.settingLevels.controls[index + 1].get('greaterThanEqual').setValue(Number(currentLessThan));
            }
        }
        formGroup.markAsDirty();
    }

    initForm() {
        this.createForm = this.formBuilder.group({
            targetPublisherId: new UntypedFormControl([]),
            campaignId: new UntypedFormControl([], [Validators.required]),
            categoryId: new UntypedFormControl(),
            calculationType: new UntypedFormControl(calculationType.NUMBER_OF_CONVERSIONS, [
                Validators.required,
            ]),
            resultId: new UntypedFormControl([]),
            excludePublisherId: new UntypedFormControl([]),
            productId: new UntypedFormControl(),
            customerType: new UntypedFormControl(),
            conversionStatuses: new UntypedFormControl([]),
            settingLevels: this.formBuilder.array([
                this.formBuilder.group({
                    greaterThanEqual: new UntypedFormControl(0, [Validators.required]),
                    lessThan: new UntypedFormControl(''),
                    rank: new UntypedFormControl(5, [Validators.required, Validators.min(5)]),
                }),
            ]),
        });
    }

    get settingLevels() {
        return this.createForm.get('settingLevels') as UntypedFormArray;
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
                greaterThanEqual: new UntypedFormControl({value: previousLessThanValue || 0, disabled: true}, [Validators.required]),
                lessThan: new UntypedFormControl(''),
                rank: new UntypedFormControl('', [Validators.required, Validators.min(5)]),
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
        this.updateGreaterThanEqual();
    }

    updateGreaterThanEqual() {
        const lastIndex = this.settingLevels.getRawValue().length - 1;
        this.settingLevels.getRawValue().forEach((value, index) => {
            if (index < lastIndex) {
                const currentLessThanValue = Number(this.settingLevels.controls[index].get('lessThan').value);
                this.settingLevels.controls[index + 1].get('greaterThanEqual').setValue(currentLessThanValue);
            }
        });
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
        const rankSettings = this.settingLevels.getRawValue().map(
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

    validateRank(rankSettings: any) {
        const rankValues = rankSettings.map((value) => Number(value.rank));
        rankValues.forEach((value, index) => {
            if (rankValues.indexOf(value) !== index && value > 0) {
                this.isDuplicateRank = true;
                this.settingLevels.at(index).get('rank').setErrors({duplicateRank: true});
            } else {
                this.isDuplicateRank = false;
            }
        });
    }

    validateLessThan(value, index) {
        const lastIndex = this.settingLevels.length - 1;
        if (lastIndex !== index && this.settingLevels.at(index).get('lessThan').hasError('lastLessThanMustBeEmpty')) {
            this.settingLevels.at(index).get('lessThan').setErrors(null);
        } else if (!hasRankSettingError(this.settingLevels.at(index))
            && lastIndex === index && value) {
            this.settingLevels.at(index).get('lessThan').setErrors({lastLessThanMustBeEmpty: true});
        }
    }
}
