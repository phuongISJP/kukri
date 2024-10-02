import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {
    AutoUpdateConversionCondition,
    autoUpdateRankPopup,
    CampaignService,
    ConversionRank,
    CountryService,
    DateRangePickerService,
    LocalizationService,
    maxOneYearPeriod,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService,
    statuses,
    tablePageSizes,
    calculationType,
    AutoUpdateConversionRankSettingDetails,
    ResponseStatusCodes,
    AutoUpdateRankService, ConversionRankHistories, maxThreeMonthsPeriod, Permissions,
    conversionPermissions
} from '../../../shared';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {BaseUpdateComponent} from '../base-update.component';
import {MatCheckboxChange} from '@angular/material/checkbox';
import {MatDialog} from '@angular/material/dialog';
import {CreateNewSettingComponent} from './create-new-setting/create-new-setting.component';
import {
    SettingDetailComponent
} from './setting-detail/setting-detail.component';
import {UpdateRankSettingComponent} from './update-rank-setting/update-rank-setting.component';
import {RankHistoryComponent} from './rank-history/rank-history.component';
import {take} from 'rxjs/operators';
import {forkJoin} from 'rxjs';

@Component({
    selector: 'app-auto-update-rank',
    templateUrl: './auto-update-rank.component.html',
    styleUrls: ['./auto-update-rank.component.scss'],
})
export class AutoUpdateRankComponent extends BaseUpdateComponent implements OnInit {
    currentPageData: ConversionRank[] = [];
    selectedItems: ConversionRank[] = [];
    dateRangePicker: any;
    searchForm: FormGroup;
    protected readonly tablePageSizes = tablePageSizes;
    isCalculationAvailable = false;
    publisherIds: number[] = [];
    campaignIds: number[] = [];
    maxLines = 100;
    isEmptyData = false;
    changedStatusItem: ConversionRank;
    isShowCalculateConfirmPopup = false;
    hasPermission = false;
    hasViewPermission = false;
    hasCalculatePermission = false;
    hasCreatePermission = false;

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
        private dialog: MatDialog,
        private cdr: ChangeDetectorRef,
    ) {
        super(
            campaignService,
            countryService,
            momentService,
            monthlyClosureService,
            permissionService,
            localizationService,
            staffAccountService,
            dateRangePickerService,
        );
    }

    ngOnInit(): void {
        this.init();
        this.initForm();
        this.initConditions();
        this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate, maxThreeMonthsPeriod);
        this.publisherIdsControl.valueChanges.subscribe((value) => {
            this.publisherIds = this.processInputValue(value);
            if (this.publisherIds.length > this.maxLines) {
                this.publisherIdsControl.setErrors({maxLines: true});
            }
        });

        this.campaignIdsControl.valueChanges.subscribe((value) => {
            this.campaignIds = this.processInputValue(value);
            if (this.campaignIds.length > this.maxLines) {
                this.campaignIdsControl.setErrors({maxLines: true});
            }
        });
        this.setPermissions();
    }

    getHasPermission() {
        if (!this.hasViewPermission && !this.hasCreatePermission && !this.hasCalculatePermission) {
            this.errorMessage = conversionPermissions.noPermissions;
            return;
        }
        this.hasPermission = true;
    }

    initConditions(): void {
        const fromDate: string = this.momentService.formatDate(this.momentService.getMomentStartDateOfThisMonth());
        const toDate: string = this.momentService.getDateToday();
        this.conditions = new AutoUpdateConversionCondition(fromDate, toDate);
    }

    initForm() {
        this.searchForm = this.formBuilder.group({
            publisherId: new FormControl([]),
            campaignId: new FormControl([], [Validators.required]),
            status: new FormControl(statuses.ACTIVE),
            calculationType: new FormControl(calculationType.NUMBER_OF_CONVERSIONS),
        });
    }

    get publisherIdsControl() {
        return this.searchForm.get('publisherId');
    }

    get campaignIdsControl() {
        return this.searchForm.get('campaignId');
    }

    processInputValue(value: string): number[] {
        const array = value.split('\n');
        return array
            .filter((item) => item !== '0')
            .map((item) => Number(item));
    }

    pageChanged($event: any) {
        if (this.page !== $event.currentPage) {
            this.fromItem = ($event.currentPage - 1) * this.pageSize + 1;
            this.toItem = this.fromItem + this.pageSize - 1;
            this.toItem = this.toItem > this.totalItems ? this.totalItems : this.toItem;
            this.page = $event.currentPage;
            this.handleSearch();
        }
    }

    handleSearch() {
        this.prepareConditions();
        this.isLoading = true;
        this.autoUpdateRankService.getRankSettings(this.conditions, this.findZoneId()).subscribe(
            (responseData: any) => {
                this.currentPageData = responseData.content;
                this.totalItems = responseData.totalCount;
                this.toItem = this.fromItem + this.pageSize - 1;
                this.toItem = this.toItem > this.totalItems ? this.totalItems : this.toItem;
                this.isEmptyData = this.currentPageData.length === 0;
                this.isLoading = false;
            },
            (error: HttpErrorResponse) => {
                this.isLoading = false;
                this.setInFormationPopupConfiguration(
                    autoUpdateRankPopup.searchFailTitle,
                    autoUpdateRankPopup.searchRankSettingFailMessage
                );
            }
        );
    }


    prepareConditions(): void {
        const status = this.searchForm.value.status === statuses.ACTIVE;
        this.conditions = new AutoUpdateConversionCondition(
            this.conditions.fromDate,
            this.conditions.toDate,
            this.page,
            status,
            this.searchForm.value.calculationType,
            this.pageSize,
        );
        if (this.publisherIdsControl.value.length > 0) {
            const ids = this.publisherIdsControl.value.split('\n');
            this.conditions.publisherIds = ids.map(id => Number(id));
        }
        if (this.campaignIdsControl.value.length > 0) {
            const ids = this.campaignIdsControl.value.split('\n');
            this.conditions.campaignIds = ids.map(id => Number(id));
        }
    }

    setTablePageSize(size: any) {
        this.pageSize = size;
        this.page = 1;
        this.fromItem = 1;
        this.toItem = this.fromItem + this.pageSize - 1;
        this.toItem = this.toItem > this.totalItems ? this.totalItems : this.toItem;
        this.handleSearch();
    }

    calculation() {
        this.isShowCalculateConfirmPopup = true;
        this.confirmPopupConfiguration.title = this.localizationService.localize(autoUpdateRankPopup.confirmCalculateTitle);
        this.confirmPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize(autoUpdateRankPopup.okBtn);
        this.confirmPopupConfiguration.actionCancellationButtonName = this.localizationService.localize(autoUpdateRankPopup.cancelBtn);
        this.confirmPopupConfiguration.actionConfirmationButtonClass = autoUpdateRankPopup.xsW30;
        this.confirmPopupConfiguration.isActionConfirmationButtonLeft = autoUpdateRankPopup.isActionConfirmationButtonLeft;
        this.confirmPopupConfiguration.messageWithInnerHtml = this.localizationService.localize(autoUpdateRankPopup.confirmCalculateMessage);
    }

    createNew() {
        const dialogRef = this.dialog.open(CreateNewSettingComponent, {
            width: '980px',
            maxHeight: '90vh',
            data: {},
            disableClose: true,
            autoFocus: false,
        });
        dialogRef.afterClosed().subscribe(result => {
        });
    }

    addMoreConversionRankSetting(item: ConversionRank) {
        this.isLoading = true;
        this.autoUpdateRankService.getConversionRankSettingDetails(item.id).subscribe(
            (responseData: AutoUpdateConversionRankSettingDetails) => {
                responseData.id = item.id;
                this.processUpdate(responseData);
                this.isLoading = false;
            },
            (error: HttpErrorResponse) => {
                this.isLoading = false;
                this.setInFormationPopupConfiguration(
                    autoUpdateRankPopup.searchFailTitle,
                    autoUpdateRankPopup.searchSettingDetailsFailMessage
                );
            }
        );
    }

    processUpdate(conversionDetails: AutoUpdateConversionRankSettingDetails) {
        const dialogRef = this.dialog.open(UpdateRankSettingComponent, {
            width: '920px',
            maxHeight: '90vh',
            data: {...conversionDetails},
            disableClose: true,
            autoFocus: false,
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.processConversionRankSettingDetails(result.id, null);
            }
        });
    }

    processConversionRankSettingDetails(id: string, clickedCampaign: number) {
        this.isLoading = true;
        this.autoUpdateRankService.getConversionRankSettingDetails(id).subscribe(
            (responseData: AutoUpdateConversionRankSettingDetails) => {
                responseData.id = id;
                this.dialog.open(SettingDetailComponent, {
                    width: '920px',
                    data: {...responseData, clickedCampaign}
                });
                this.isLoading = false;
            },
            (error: HttpErrorResponse) => {
                this.isLoading = false;
                this.setInFormationPopupConfiguration(
                    autoUpdateRankPopup.searchFailTitle,
                    autoUpdateRankPopup.searchSettingDetailsFailMessage
                );
            }
        );
    }

    showHistory(item: ConversionRank) {
        this.isLoading = true;
        this.autoUpdateRankService.getRankSettingsHistories(item.id).subscribe(
            (responseData: ConversionRankHistories[]) => {
                this.openRankHistory(responseData);
                this.isLoading = false;
            },
            (error: HttpErrorResponse) => {
                this.isLoading = false;
                this.setInFormationPopupConfiguration(
                    autoUpdateRankPopup.searchFailTitle,
                    autoUpdateRankPopup.searchSettingHistoriesFailMessage
                );
            }
        );
    }

    openRankHistory(rankHistory: any) {
        this.dialog.open(RankHistoryComponent, {
            width: '920px',
            data: [...rankHistory],
        });
    }

    changeStatus(item: ConversionRank, $event: boolean) {
        this.changedStatusItem = item;
        this.changedStatusItem.status = $event;
        this.popupConfiguration($event);
    }

    selectAll(event: MatCheckboxChange): void {
        if (event.checked) {
            this.currentPageData.forEach(row => {
                if (!this.existsItems(row)) {
                    this.selectedItems.push(row);
                }
            });
        } else {
            this.resetSelectedItems();
        }
        this.isCalculationAvailable = this.selectedItems.length > 0 && this.selectedItems.every(item => item.status === true);
    }

    toggleCheckbox = (item: ConversionRank, event: MatCheckboxChange): void => {
        if (event.checked) {
            this.selectedItems.push(item);
        } else {
            const index = this.selectedItems.indexOf(item);
            if (index >= 0) {
                this.selectedItems.splice(index, 1);
            }
        }
        this.isCalculationAvailable = this.selectedItems.length > 0 && this.selectedItems.every(item => item.status === true);
    };

    resetSelectedItems = () => this.selectedItems = [];
    allChecked = (): boolean => this.selectedItems.length > 0 && this.selectedItems.length === this.currentPageData.length;
    isIndeterminate = (): boolean => this.selectedItems.length > 0 && !this.allChecked();
    existsItems = (item: ConversionRank): boolean => this.selectedItems.indexOf(item) > -1;

    confirmProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowConfirmPopup = false;
            const payload = {id: this.changedStatusItem.id, status: this.changedStatusItem.status};
            this.autoUpdateRankService
                .updateStatusConversionRankSettings(payload)
                .subscribe(
                    (response: any) => {
                        this.isLoading = false;
                        if (response.status === ResponseStatusCodes.ok) {
                            this.setInFormationPopupConfiguration(
                                autoUpdateRankPopup.updateSuccessTitle,
                                autoUpdateRankPopup.updateStatusSuccessMessage
                            );
                        } else {
                            this.setInFormationPopupConfiguration(
                                autoUpdateRankPopup.updateFailTitle,
                                autoUpdateRankPopup.updateStatusFailMessage
                            );
                        }
                    },
                    (error: Response) => {
                        this.isLoading = false;
                        this.setInFormationPopupConfiguration(
                            autoUpdateRankPopup.updateFailTitle,
                            autoUpdateRankPopup.updateStatusFailMessage
                        );
                    }
                );
        } else {
            this.changedStatusItem.status = !this.changedStatusItem.status;
            this.isShowConfirmPopup = false;
        }
    }

    popupConfiguration(status) {
        const message = status ? autoUpdateRankPopup.activeMessage : autoUpdateRankPopup.deactiveMessage;
        this.isShowConfirmPopup = true;
        this.confirmPopupConfiguration.title = this.localizationService.localize(autoUpdateRankPopup.title);
        this.confirmPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize(autoUpdateRankPopup.confirmButton);
        this.confirmPopupConfiguration.actionCancellationButtonName = this.localizationService.localize(autoUpdateRankPopup.cancelButton);
        this.confirmPopupConfiguration.actionConfirmationButtonClass = autoUpdateRankPopup.xsW30;
        this.confirmPopupConfiguration.isActionConfirmationButtonLeft = autoUpdateRankPopup.isActionConfirmationButtonLeft;
        this.confirmPopupConfiguration.messageWithInnerHtml = this.localizationService.localize(message);
    }

    openDetail(item: ConversionRank, index) {
        const clickedCampaign = item.campaignIds[index];
        this.processConversionRankSettingDetails(item.id, clickedCampaign);
    }

    confirmCalculateProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowCalculateConfirmPopup = false;
            this.autoUpdateRankService.calculateRankSetting().pipe(take(1)).subscribe();
            this.setInFormationPopupConfiguration(
                autoUpdateRankPopup.requestCalculateTitle,
                autoUpdateRankPopup.requestCalculateMessage
            );
        } else {
            this.isShowCalculateConfirmPopup = false;
        }
    }

    setPermissions() {
        this.isLoading = true;
        forkJoin([
            this.permissionService.hasPermission(Permissions.viewConversionRankSettings),
            this.permissionService.hasPermission(Permissions.createConversionRankSettings),
            this.permissionService.hasPermission(Permissions.calculateConversionRankSettings)]).subscribe(
            ([hasPermissionOfSearch, hasPermissionOfCreate, hasPermissionOfCalculate]) => {
                this.hasViewPermission = hasPermissionOfSearch;
                this.hasCreatePermission = hasPermissionOfCreate;
                this.hasCalculatePermission = hasPermissionOfCalculate;
                this.isLoading = false;
                this.getHasPermission();
            }
        );
    }
}
