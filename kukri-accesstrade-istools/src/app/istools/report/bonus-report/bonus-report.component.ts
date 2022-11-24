import {Component} from '@angular/core';
import {
    apiParamValueSeparator,
    BonusProps,
    BonusReportConditions,
    BonusReportItem,
    bonusTableColumnNames,
    bonusType,
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxFilterPipe,
    CheckboxService,
    conversionStatus,
    conversionStatusNames,
    CountryService,
    dailyReportMaxDays,
    DateRangePickerService,
    EmailService,
    FileService,
    GoogleChartsService,
    ItemValuesPipe,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    periodBase,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService
} from '../../../shared';

import {MatDialog} from '@angular/material/dialog';
import {MatSnackBar, MatSnackBarConfig, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition} from '@angular/material/snack-bar';
import {FormBuilder, FormControl, FormGroup} from '@angular/forms';
import {DateBasedReportComponent} from '../date-based-report.component';
import {MatCheckboxChange} from '@angular/material';
import {mockReportData, shuffle} from './mockReportData';
import {Angular5Csv} from 'angular5-csv/dist/Angular5-csv';
import * as XLSX from 'xlsx';
import {env} from '../../../../environments/environment';

@Component({
    selector: 'at-bonus-report',
    templateUrl: './bonus-report.component.html',
    styleUrls: ['./bonus-report.component.scss']
})
export class BonusReportComponent extends DateBasedReportComponent<BonusReportItem, BonusReportConditions> {
    alertMessage: string = '';
    alertClass: string | string[] = '';
    alertConfig: MatSnackBarConfig = {};
    horizontalPosition: MatSnackBarHorizontalPosition = 'center';
    verticalPosition: MatSnackBarVerticalPosition = 'top';
    selectedCountryCode: string = env.countryCode;
    currentPageData: BonusReportItem[];
    isFixedBonus: boolean = false;
    isConversionBonus: boolean = false;
    isAllBonusType: boolean = true;
    isFailed: boolean = false;
    showFilterStatus: boolean = false;
    currentPage: number = 1;
    currentPageSize: number = 10;


    conversionStatuses: any[] = [
        {name: conversionStatusNames.PENDING, value: conversionStatus.pending, checked: true},
        {name: conversionStatusNames.APPROVED, value: conversionStatus.approved, checked: true},
        {name: conversionStatusNames.REJECTED, value: conversionStatus.rejected, checked: true},
    ];
    selectedStatuses: Checkbox[] = this.conversionStatuses.map(item => {
        return new Checkbox(item.value, item.checked);
    });
    selectedStatusLabels: string[] = this.selectedStatuses.filter(item => item.value).map(item => {
        return item.name;
    });
    bonusTypes: any[] = [
        {name: 'All', value: bonusType.all},
        {name: 'Fixed Bonus', value: bonusType.fixed},
        {name: 'Conversion Bonus', value: bonusType.conversion},
    ];
    selectedReportItems: BonusReportItem[] = [];
    searchBonusConfig: FormGroup = this.formBuilder.group({
        period: new FormControl(),
        bonusType: new FormControl(this.bonusTypes[0].value),
        bonusSettingId: new FormControl(),
        campaignName: new FormControl(),
        campaignId: new FormControl(),
        periodBase: new FormControl(periodBase.occurrenceDate),
        siteName: new FormControl(),
        siteIds: new FormControl(),
        selectedStatuses: new FormControl(this.selectedStatuses)
    });

    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected checkboxService: CheckboxService,
        protected checkboxFilterPipe: CheckboxFilterPipe,
        protected itemValuesPipe: ItemValuesPipe,
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected reportService: ReportService,
        protected googleChartsService: GoogleChartsService,
        protected categoryService: CategoryService,
        protected publisherAgencyService: PublisherAgencyService,
        protected countryService: CountryService,
        protected emailService: EmailService,
        protected permissionService: PermissionService,
        protected snackBar: MatSnackBar,
        protected dialog: MatDialog,
        protected formBuilder: FormBuilder,
    ) {
        super(dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService, emailService,
            permissionService);
    }

    ngOnInit() {
        this.enablePublisherType();
        this.initConditions();
        this.initDateRangePicker(this.getConditions().fromDate, this.getConditions().toDate, dailyReportMaxDays);
    }

    exists = (item): boolean => this.conversionStatuses.indexOf(item.value) > -1;

    toggleBonusStatus(item, event: MatCheckboxChange): void {
        item.value = event.checked;
    };

    showFilterStatuses(): void {
        this.bonusProps.showFilterStatus = this.showFilterStatus;
    }

    prepareReportConditions() {
        this.conditions.countryCode = this.selectedCountryCode;
        this.conditions.selectedCountryCode = this.selectedCountryCode;
        this.conditions.selectedBonusType = this.searchBonusConfig.value.bonusType;
        this.conditions.selectedStatuses = this.checkboxFilterPipe.transform(this.selectedStatuses);
        this.conditions.selectedPeriodBase = this.searchBonusConfig.value.periodBase;
        this.conditions.bonusSettingIds = this.searchBonusConfig.value.bonusSettingId;
        this.conditions.campaignIds = this.searchBonusConfig.value.campaignId;
        this.conditions.siteIds = this.searchBonusConfig.value.siteIds;
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform(this.selectedCampaignNames, apiParamValueSeparator);
        this.conditions.selectedSites = this.itemValuesPipe.transform(this.selectedSiteNames, apiParamValueSeparator);
    };

    downloadBonusReport(): void {
        this.prepareReportConditions();
        this.showDownloadConfirmationPopup(this.getConditions());
    };

    handleSearch(): void {
        if (this.searchBonusConfig.valid) {
            this.prepareReportConditions();
            this.isLoading = true;
            setTimeout(() => {
                this.isLoading = false;
            }, 1000);
            this.isConversionBonus = this.conditions.selectedBonusType === bonusType.conversion;
            this.isFixedBonus = this.conditions.selectedBonusType === bonusType.fixed;
            this.isAllBonusType = this.conditions.selectedBonusType === bonusType.all;
            this.currentPageData = shuffle(mockReportData);
            this.showFilterStatuses();
            this.initBonusProps();
            this.selectedStatusLabels = this.selectedStatuses.filter(item => item.value).map(item => {
                return item.name;
            });
            //TODO : generate params & call api
        }
    };

    private initBonusProps(): void {
        this.bonusProps.reportItems = shuffle(mockReportData);
        this.bonusProps.currentPage = this.currentPage;
        this.bonusProps.currentPageSize = this.currentPageSize;
        this.bonusProps.setPage(1);
        this.bonusProps.setCurrentPageData();
        this.bonusProps.currentPageData = shuffle(mockReportData).slice(0, 10);
        this.bonusProps.selectedStatusLabels = this.selectedStatusLabels;
    };

    processError = (error: any) => {
        this.alertClass = ['alert-danger', 'tax-alert'];
        this.alertConfig = {
            duration: 3000,
            horizontalPosition: this.horizontalPosition,
            verticalPosition: this.verticalPosition,
            panelClass: this.alertClass
        };
        if (error.error && error.error.statusCode) {
            this.alertMessage = error.error.errorMessage;
            this.snackBar.open(this.alertMessage, '', this.alertConfig);
        }
        if (!error.error || error.status === 0) {
            this.alertMessage = 'Something went wrong!';
            this.snackBar.open(this.alertMessage, '', this.alertConfig);
        }
    };

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate(this.momentService.getMomentStartDateOfThisMonth());
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new BonusReportConditions(fromDate, toDate);
    };

    exportBonusReport(fileType: string): void {
        const periodFrom = this.getConditions().fromDate;
        const periodTo = this.getConditions().toDate;
        const fileName = `BonusReport_${periodFrom}-${periodTo}`;
        const data = this.bonusProps.reportItems.map(exportHeader => {
            return {
                [bonusTableColumnNames.bonusId]: exportHeader.id || '--',
                [bonusTableColumnNames.status]: exportHeader.status || '--',
                [bonusTableColumnNames.campaignId]: exportHeader.campaignId || '--',
                [bonusTableColumnNames.confirmationTime]: exportHeader.confirmationTime || '--',
                [bonusTableColumnNames.publisherBonus]: exportHeader.publisher_bonus || '--',
                [bonusTableColumnNames.atBonus]: exportHeader.at_bonus || '--',
                [bonusTableColumnNames.publisherAgentBonus]: exportHeader.publisher_agent_bonus || '--',
                [bonusTableColumnNames.merchantAgentBonus]: exportHeader.merchant_agent_bonus || '--',
                [bonusTableColumnNames.siteId]: exportHeader.siteId || '--',
                [bonusTableColumnNames.bonusSettingId]: exportHeader.bonus_setting_id || '--',
            };
        });
        const options = {
            fieldSeparator: ',',
            quoteStrings: '"',
            decimalSeparator: '.',
            showLabels: true,
            showTitle: false,
            useTextFile: false,
            useBom: true,
            headers: Object.keys(data[0]),
            useKeysAsHeaders: true,
        };
        const excelFile = () => {
            const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
            const wb: XLSX.WorkBook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'bonus_report');
            XLSX.writeFile(wb, fileName + '.xlsx');
        };
        switch (fileType) {
            case 'csv':
                new Angular5Csv(data, fileName, options);
                break;
            case 'xlsx':
                excelFile();
                break;
            default:
                break;
        }
    };

    transformTextToTitleCase = (text: string): string => {
        return text.charAt(0).toUpperCase() + text.substr(1).toLowerCase();
    };

    getConditions(): BonusReportConditions {
        return this.conditions;
    };

    setCurrentPageData(): void {
        let endPoint: number = this.bonusProps.currentPage * this.bonusProps.currentPageSize;
        if (this.bonusProps.reportItems.length > 0) {
            this.bonusProps.currentPageData = this.bonusProps.reportItems.slice(endPoint - this.bonusProps.currentPageSize, endPoint);
        }
    };

    setPage(pageNo: number): void {
        this.bonusProps.currentPage = pageNo;
        this.setCurrentPageData();
    };

    bonusProps: BonusProps = {
        currentPageData: this.currentPageData,
        conversionStatuses: this.conversionStatuses,
        showFilterStatus: this.showFilterStatus,
        conditions: this.conditions,
        selectedStatusLabels: this.selectedStatusLabels,
        searchBonusConfig: this.searchBonusConfig,
        reportItems: this.reportItems,
        currentPage: this.currentPage,
        currentPageSize: this.currentPageSize,
        exportBonusReport: this.exportBonusReport.bind(this),
        toggleBonusStatus: this.toggleBonusStatus.bind(this),
        setCurrentPageData: this.setCurrentPageData.bind(this),
        setPage: this.setPage.bind(this),

    };
}
