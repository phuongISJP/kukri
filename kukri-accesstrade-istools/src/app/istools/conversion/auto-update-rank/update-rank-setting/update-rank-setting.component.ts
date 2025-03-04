import { Component, Inject, OnInit } from '@angular/core';
import {
    AutoUpdateConversionRankSettingDetails,
    AutoUpdateConversionRankUpdatePayload,
    autoUpdateRankPopup,
    AutoUpdateRankService,
    calculationType,
    CampaignService,
    conversionUpdateRankSettingTableHeader,
    CountryService,
    DateRangePickerService,
    EXCLUDE_PUBLISHER_IDS_PATH,
    hasRankSettingError,
    isRangesOverlap,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    PopupConfiguration,
    RankSetting,
    ResponseStatusCodes,
    StaffAccountService,
    STRING_EMPTY,
    TARGET_PUBLISHER_IDS_PATH
} from '../../../../shared';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup,
    Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import * as moment from 'moment';
import { BaseUpdateComponent } from '../../base-update.component';

@Component({
    selector: 'app-update-rank-setting',
    templateUrl: './update-rank-setting.component.html',
    styleUrls: ['./update-rank-setting.component.scss'],
})
export class UpdateRankSettingComponent extends BaseUpdateComponent implements OnInit {
    confirmPopupConfiguration: PopupConfiguration = new PopupConfiguration();
    displayColumns = [
        conversionUpdateRankSettingTableHeader.greaterThanEqual,
        conversionUpdateRankSettingTableHeader.lessThan,
        conversionUpdateRankSettingTableHeader.rank,
        conversionUpdateRankSettingTableHeader.actions,
    ];

    tempValues = [];
    editForm: UntypedFormGroup;
    isShowConfirmPopup: boolean;
    maxSettingItems = 20;
    formControlNames = [
        'greaterThanEqual',
        'lessThan',
        'rank',
        'isOldRank'
    ];
    protected readonly TARGET_PUBLISHER_IDS_PATH = TARGET_PUBLISHER_IDS_PATH;
    protected readonly EXCLUDE_PUBLISHER_IDS_PATH = EXCLUDE_PUBLISHER_IDS_PATH;
    isDuplicateRank = false;
    isLessThanGreaterThanEqualValid = false;
    HYPHEN_SYMBOL = '-';

    constructor(
        protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected monthlyClosureService: MonthlyClosureService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        protected dateRangePickerService: DateRangePickerService,
        private dialogRef: MatDialogRef<UpdateRankSettingComponent>,
        protected localizationService: LocalizationService,
        private formBuilder: UntypedFormBuilder,
        private router: Router,
        protected momentService: MomentService,
        private autoUpdateRankService: AutoUpdateRankService,
        @Inject(MAT_DIALOG_DATA) public rankSettingDetail: AutoUpdateConversionRankSettingDetails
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
        this.initForm();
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

        this.initSettingLevels();
    }

    initForm() {
        this.editForm = new UntypedFormGroup({
            settingLevels: this.formBuilder.array([
                this.formBuilder.group({
                    greaterThanEqual: new UntypedFormControl(0, [Validators.required]),
                    lessThan: new UntypedFormControl(''),
                    rank: new UntypedFormControl(5, [Validators.required]),
                    isOldRank: new UntypedFormControl(false)
                })
            ])
        });
    }

    initSettingLevels() {
        this.rankSettingDetail.rankSettings.forEach((value, index) => {
            const control = this.formBuilder.group({
                greaterThanEqual: new UntypedFormControl({value: value.greaterThanEqual, disabled: index !== 0}, [Validators.required]),
                lessThan: new UntypedFormControl(value.lessThan),
                rank: new UntypedFormControl(value.rank, [Validators.required, Validators.min(5)]),
                isOldRank: new UntypedFormControl(true)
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
    }

    get settingLevels() {
        return this.editForm.get('settingLevels') as UntypedFormArray;
    }

    get lastSettingLevel() {
        return this.settingLevels.controls[this.settingLevels.length - 1];
    }

    addControl(index?: number) {
        if (this.settingLevels.length <= this.maxSettingItems) {
            const previousLessThanValue = Number(this.settingLevels.controls[index].get('lessThan').value);
            const control = this.formBuilder.group({
                greaterThanEqual: new UntypedFormControl({value: previousLessThanValue || 0, disabled: true}, [Validators.required]),
                lessThan: new UntypedFormControl(''),
                rank: new UntypedFormControl('', [Validators.required, Validators.min(5)]),
                isOldRank: new UntypedFormControl(false)
            });
            if (this.settingLevels.length > 0) {
                this.lastSettingLevel.markAsPristine();
                this.tempValues.push(this.lastSettingLevel.value);
            }
            this.settingLevels.push(control);
            this.settingLevels.markAsDirty();
        }
    }

    removeControl(index) {
        if (this.settingLevels.at(index).get('isOldRank').value) {
            Swal.fire({
                title: this.localizationService.localize(autoUpdateRankPopup.removeRankSettingTitle),
                text: this.localizationService.localize(autoUpdateRankPopup.removeRankSettingMessage),
                showCancelButton: true,
                confirmButtonText: this.localizationService.localize(autoUpdateRankPopup.confirmButton),
                cancelButtonText: this.localizationService.localize(autoUpdateRankPopup.cancelButton),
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
    cancel() {
        if (this.editForm.dirty) {
            this.createCancelConfirmConfig();
        } else {
            this.dialogRef.close();
        }
    }

    createCancelConfirmConfig() {
        this.isShowConfirmPopup = true;
        this.confirmPopupConfiguration.title = this.localizationService.localize(autoUpdateRankPopup.confirmCancelTitle);
        this.confirmPopupConfiguration.message = this.localizationService
            .localize(autoUpdateRankPopup.confirmCancelUpdateMessage);
        this.confirmPopupConfiguration.actionCancellationButtonName = this.localizationService.localize(autoUpdateRankPopup.cancelButton);
        this.confirmPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize(autoUpdateRankPopup.confirmButton);
        this.confirmPopupConfiguration.actionConfirmationButtonClass = autoUpdateRankPopup.xsW30;
        this.confirmPopupConfiguration.isActionConfirmationButtonLeft = autoUpdateRankPopup.isActionConfirmationButtonLeft;
    }

    confirmProcess(isConfirmed: boolean) {
        this.isShowConfirmPopup = false;
        if (isConfirmed) {
            this.dialogRef.close();
        }
    }

    navigation(path: string) {
        const url = this.router.serializeUrl(
            this.router.createUrlTree([`istools/conversion/auto-update-rank/${path}/${this.rankSettingDetail.id}`])
        );
        window.open('#' + url, '_blank');
    }

    onInputChange($event: Event, index: number, formControlName: string) {
        const nextRankSetting = this.settingLevels.at(index + 1);
        if (formControlName === 'lessThan' && nextRankSetting) {
            const currentLessThan = this.settingLevels.at(index).value.lessThan;
            if (STRING_EMPTY !== currentLessThan) {
                this.settingLevels.controls[index + 1].get('greaterThanEqual').setValue(Number(currentLessThan));
            }
        }
    }

    updateRankSetting() {
        this.isLoading = true;
        const rankSettings = this.settingLevels.getRawValue().map(
            (setting) => new RankSetting(
                Number(setting.greaterThanEqual),
                setting.lessThan !== '' &&  setting.lessThan ? Number(setting.lessThan) : null,
                Number(setting.rank)
            )
        );
        const payload = new AutoUpdateConversionRankUpdatePayload(this.rankSettingDetail.id, rankSettings);
        this.autoUpdateRankService
            .updateConversionRankSettings(payload)
            .subscribe(
                (response: any) => {
                    this.isLoading = false;
                    if (response.status === ResponseStatusCodes.ok) {
                        this.dialogRef.close({id: this.rankSettingDetail.id});
                    } else {
                        this.setInFormationPopupConfiguration(
                            autoUpdateRankPopup.updateFailTitle,
                            autoUpdateRankPopup.updateRankSettingFailMessage
                        );
                    }
                },
                (error: Response) => {
                    this.isLoading = false;
                    this.setInFormationPopupConfiguration(
                        autoUpdateRankPopup.updateFailTitle,
                        autoUpdateRankPopup.updateRankSettingFailMessage
                    );
                }
            );
    }


    get campaignIds() {
        const campaignIds = this.rankSettingDetail.campaignIds;
        return campaignIds && campaignIds.join(', ');
    }

    get conversionDate() {
        const fromDate = this.momentService.formatDate(moment(this.rankSettingDetail.fromDate, moment.defaultFormat));
        const toDate = this.momentService.formatDate(moment(this.rankSettingDetail.toDate, moment.defaultFormat));
        return `${fromDate} - ${toDate}`;
    }

    get resultIds() {
        const resultIds = this.rankSettingDetail.resultIds;
        return resultIds && resultIds.join(', ');
    }

    get targetPublisherIds() {
        const targetPublisherIds = this.rankSettingDetail.targetPublisherIds;
        return targetPublisherIds ? `${targetPublisherIds.length} entries` : this.HYPHEN_SYMBOL;
    }

    get excludePublisherIds() {
        const excludePublisherIds = this.rankSettingDetail.excludePublisherIds;
        return excludePublisherIds ? `${excludePublisherIds.length} entries` : this.HYPHEN_SYMBOL;
    }

    get conversionStatus() {
        const conversionStatuses = this.rankSettingDetail.conversionStatuses.map(
            status => status.charAt(0) + status.slice(1).toLowerCase());
        return conversionStatuses.join(', ');
    }

    get calculationType() {
        if (this.rankSettingDetail.calculationType === calculationType.NUMBER_OF_CONVERSIONS) {
            return calculationType.NUMBER_OF_CONVERSIONS_LABEL;
        }
        if (this.rankSettingDetail.calculationType === calculationType.TOTAL_COMMISSION) {
            return calculationType.TOTAL_COMMISSION_LABEL;
        }
        if (this.rankSettingDetail.calculationType === calculationType.PUBLISHER_COMMISSION) {
            return calculationType.PUBLISHER_COMMISSION_LABEL;
        }
    }

    get isChangedRankSettings() {
        const baseRankSettings = this.rankSettingDetail.rankSettings;
        const updatedRankSettings = this.settingLevels.getRawValue();
        return updatedRankSettings.length !== baseRankSettings.length || baseRankSettings.some((rankSetting, index) => {
            const rank = Number(updatedRankSettings[index].rank);
            const greaterThanEqual = Number(updatedRankSettings[index].greaterThanEqual);
            const lessThan = updatedRankSettings[index].lessThan ? Number(updatedRankSettings[index].lessThan) : Infinity;
            const baseLessThan = rankSetting.lessThan ? Number(rankSetting.lessThan) : Infinity;
            return Number(rankSetting.rank) !== rank
                || Number(rankSetting.greaterThanEqual) !== greaterThanEqual
                || baseLessThan !== lessThan;
        });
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

    onTab( $event: any, i: number ) {
        if ($event.keyCode === 9) {
            $event.preventDefault();
            this.addControl(i);
        }
    }
}
