import {ChangeDetectorRef, Component, OnInit} from "@angular/core";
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
    tablePageSizes
} from "../../../shared";
import {FormBuilder, FormControl, FormGroup} from "@angular/forms";
import {BaseUpdateComponent} from "../base-update.component";
import {MatCheckboxChange} from "@angular/material/checkbox";
import {MatDialog} from "@angular/material/dialog";
import {CreateNewSettingComponent} from "./create-new-setting/create-new-setting.component";
import mockData from "./mock-data";
import {
    SettingDetailComponent
} from "./setting-detail/setting-detail.component";
import {UpdateRankSettingComponent} from "./update-rank-setting/update-rank-setting.component";
import {RankHistoryComponent} from "./rank-history/rank-history.component";

@Component({
    selector: "app-auto-update-rank",
    templateUrl: "./auto-update-rank.component.html",
    styleUrls: ["./auto-update-rank.component.scss"],
})
export class AutoUpdateRankComponent extends BaseUpdateComponent implements OnInit {
    currentPageData: ConversionRank[] = [];
    selectedItems: ConversionRank[] = [];
    isLoading = false;
    dateRangePicker: any;
    searchForm: FormGroup;
    ACTIVE = statuses.ACTIVE;
    DEACTIVE = statuses.DEACTIVE;
    protected readonly tablePageSizes = tablePageSizes;
    isCalculationAvailable = false;
    publisherIds: number[] = [];
    campaignIds: number[] = [];
    maxLines = 100;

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
        )
    }

    ngOnInit(): void {
        this.hasPermission = true;
        this.initForm();
        this.initConditions();
        this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate, maxOneYearPeriod);
        this.publisherIdsControl.valueChanges.subscribe((value) => {
            this.publisherIds = this.processInputValue(value);
            if (this.publisherIds.length > this.maxLines) {
                this.publisherIdsControl.setErrors({ maxLines: true });
            }
        });

        this.campaignIdsControl.valueChanges.subscribe((value) => {
            this.campaignIds = this.processInputValue(value);
            if (this.campaignIds.length > this.maxLines) {
                this.campaignIdsControl.setErrors({ maxLines: true });
            }
        });
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate(this.momentService.getMomentStartDateOfThisMonth());
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new AutoUpdateConversionCondition(fromDate, toDate);
    }

    initForm() {
        this.searchForm = this.formBuilder.group({
            publisherId: new FormControl([]),
            campaignId: new FormControl([]),
            status: new FormControl(),
            calculationType: new FormControl(),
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
        this.fromItem = ($event.currentPage - 1) * this.pageSize + 1;
        this.toItem = this.fromItem + this.pageSize - 1;
    }
    handleSearch() {
        this.currentPageData = mockData;
        this.prepareConditions();
    }

    prepareConditions(): void {
        this.conditions = new AutoUpdateConversionCondition(
            this.conditions.fromDate,
            this.conditions.toDate,
            this.page,
            this.searchForm.value.status,
            this.searchForm.value.calculationType,
            this.pageSize,
        );
        if (this.publisherIdsControl.value.length > 0) {
            let ids = this.publisherIdsControl.value.split('\n');
            this.conditions.publisherIds = ids.map(id => Number(id));
        }
        if (this.campaignIdsControl.value.length > 0) {
            let ids = this.campaignIdsControl.value.split('\n');
            this.conditions.campaignIds = ids.map(id => Number(id));
        }
    }

    setTablePageSize(size: any) {
        this.pageSize = size;
        this.prepareConditions();
        this.cdr.detectChanges();
    }

    calculation() {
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
        const dialogRef = this.dialog.open(UpdateRankSettingComponent, {
            width: '920px',
            maxHeight: '90vh',
            data: {},
            disableClose: true,
            autoFocus: false,
        });

        dialogRef.afterClosed().subscribe(result => {
            if(result) {
               this.dialog.open(SettingDetailComponent, {
                    width: '920px',
               });
            }
        });
    }

    history(item: ConversionRank) {
        const dialogRef = this.dialog.open(RankHistoryComponent, {
            width: '920px',
            data: {},
        });

        dialogRef.afterClosed().subscribe(result => {
        });
    }

    changeStatus(item: ConversionRank, $event: boolean) {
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
        this.isCalculationAvailable = this.selectedItems.length > 0 && this.selectedItems.every(item => item.status === statuses.ACTIVE)
    };

    toggleCheckbox = (item: ConversionRank, event: MatCheckboxChange): void => {
        if (event.checked) {
            this.selectedItems.push(item);
        } else {
            const index = this.selectedItems.indexOf(item);
            if (index >= 0) {
                this.selectedItems.splice(index, 1);
            }
        }
        this.isCalculationAvailable = this.selectedItems.length > 0 && this.selectedItems.every(item => item.status === statuses.ACTIVE)
    };

    resetSelectedItems = () => this.selectedItems = [];
    allChecked = (): boolean => this.selectedItems.length > 0 && this.selectedItems.length === this.currentPageData.length;
    isIndeterminate = (): boolean => this.selectedItems.length > 0 && !this.allChecked();
    existsItems = (item: ConversionRank): boolean => this.selectedItems.indexOf(item) > -1;

    confirmProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowConfirmPopup = false;
        } else {
            this.isShowConfirmPopup = false;
        }
    };

    popupConfiguration(status: boolean) {
        const message = status ? autoUpdateRankPopup.activeMessage : autoUpdateRankPopup.deactiveMessage;
        this.isShowConfirmPopup = true
        this.confirmPopupConfiguration.title = this.localizationService.localize(autoUpdateRankPopup.title);
        this.confirmPopupConfiguration.actionConfirmationButtonName = this.localizationService.localize(autoUpdateRankPopup.confirmButton);
        this.confirmPopupConfiguration.actionCancellationButtonName = this.localizationService.localize(autoUpdateRankPopup.cancelButton);
        this.confirmPopupConfiguration.actionConfirmationButtonClass = autoUpdateRankPopup.xsW30;
        this.confirmPopupConfiguration.isActionConfirmationButtonLeft = autoUpdateRankPopup.isActionConfirmationButtonLeft;
        this.confirmPopupConfiguration.messageWithInnerHtml = this.localizationService.localize(message);
    }

    openDetail(campaignId: number) {
        this.dialog.open(SettingDetailComponent, {
            width: '920px',
            data: {campaignId: campaignId},
        });
    }
}