import {Component, Inject, OnInit} from '@angular/core';
import {
    AutoUpdateConversionRankSettingDetails, AutoUpdateConversionRankUpdatePayload,
    autoUpdateRankPopup, AutoUpdateRankService,
    calculationType, CampaignService,
    conversionUpdateRankSettingTableHeader, CountryService, DateRangePickerService,
    EXCLUDE_PUBLISHER_IDS_PATH, hasRankSettingError, isRangesOverlap,
    LocalizationService, MomentService, MonthlyClosureService, PermissionService,
    PopupConfiguration, RankSetting, ResponseStatusCodes, StaffAccountService,
    statuses, STRING_EMPTY,
    TARGET_PUBLISHER_IDS_PATH
} from '../../../../shared';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import Swal from 'sweetalert2';
import * as moment from 'moment';
import {BaseUpdateComponent} from '../../base-update.component';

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
    editForm: FormGroup;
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
        private formBuilder: FormBuilder,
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
            const rankValues = values.map((value) => Number(value.rank));
            rankValues.forEach((value, index) => {
                if (rankValues.indexOf(value) !== index && value > 0) {
                    this.isDuplicateRank = true;
                    this.settingLevels.at(index).get('rank').setErrors({duplicateRank: true});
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
        });
    }

    initSettingLevels() {
        this.rankSettingDetail.rankSettings.forEach((value, index) => {
            const control = this.formBuilder.group({
                greaterThanEqual: new FormControl(value.greaterThanEqual, [Validators.required]),
                lessThan: new FormControl(value.lessThan),
                rank: new FormControl(value.rank, [Validators.required, Validators.min(5)]),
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
    }

    get settingLevels() {
        return this.editForm.get('settingLevels') as FormArray;
    }

    get lastSettingLevel() {
        return this.settingLevels.controls[this.settingLevels.length - 1];
    }

    addControl(index?: number) {
        if (this.settingLevels.length <= this.maxSettingItems) {
            const previousLessThanValue = Number(this.settingLevels.controls[index].get('lessThan').value);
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
    }

    updateRankSetting() {
        this.isLoading = true;
        const rankSettings = this.settingLevels.value.map(
            (setting) => new RankSetting(
                Number(setting.greaterThanEqual),
                setting.lessThan !== '' ? Number(setting.lessThan) : null,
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
        const  campaignIds = this.rankSettingDetail.campaignIds;
        return campaignIds && campaignIds.join(', ');
    }

    get conversionDate() {
        const fromDate = this.momentService.formatDate(moment(this.rankSettingDetail.fromDate, moment.defaultFormat));
        const toDate = this.momentService.formatDate(moment(this.rankSettingDetail.toDate, moment.defaultFormat));
        return `${fromDate} - ${toDate}`;
    }

    get resultIds() {
        const  resultIds = this.rankSettingDetail.resultIds;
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
        const updatedRankSettings = this.settingLevels.value;

        return updatedRankSettings.length !== baseRankSettings.length
            || this.rankSettingDetail.rankSettings.every((rankSetting, index) => {
                return rankSetting.rank !== updatedRankSettings[index].rank
                    || rankSetting.greaterThanEqual !== updatedRankSettings[index].greaterThanEqual
                    || rankSetting.lessThan !== updatedRankSettings[index].lessThan;
        });
    }
}
