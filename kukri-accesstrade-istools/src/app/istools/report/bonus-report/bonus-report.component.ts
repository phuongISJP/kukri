import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormControl, FormGroup} from '@angular/forms';

import {MatDialog} from '@angular/material/dialog';
import {
    apiParamValueSeparator,
    BonusProps,
    BonusReportConditions,
    BonusReportItem,
    BonusReportResponse,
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
    Permissions,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SharedFunctions,
    SiteService
} from '../../../shared';
import {DateBasedReportComponent} from '../date-based-report.component';
import {
    debounceTime,
    distinctUntilChanged,
    filter,
    switchMap,
    tap
} from 'rxjs/operators';

@Component({
    selector: 'at-bonus-report',
    templateUrl: './bonus-report.component.html',
    styleUrls: ['./bonus-report.component.scss']
})
export class BonusReportComponent extends DateBasedReportComponent<BonusReportItem, BonusReportConditions> implements OnInit {
    isFixedBonus: boolean = false;
    isConversionBonus: boolean = false;
    isAllBonusType: boolean = true;
    isFailed: boolean = false;
    showFilterStatus: boolean = false;
    currentPage: number = 1;
    currentPageSize: number = 10;
    totalItems: number;
    fixedBonusItems: BonusReportItem[] = [];
    conversionBonusItems: BonusReportItem[] = [];
    zoneId: string;
    isLoading: boolean = false;

    bonusStatuses: any[] = [
        {name: conversionStatusNames.PENDING, value: conversionStatus.pending, checked: true},
        {name: conversionStatusNames.APPROVED, value: conversionStatus.approved, checked: true},
        {name: conversionStatusNames.REJECTED, value: conversionStatus.rejected, checked: true}
    ];
    selectedStatuses: Checkbox[] = this.bonusStatuses.map(item => {
        return new Checkbox(item.value, item.checked);
    });
    selectedStatusLabels: string[];
    bonusTypes: any[] = [
        {name: 'All', value: bonusType.all},
        {name: 'Fixed Bonus', value: bonusType.fixed},
        {name: 'Conversion Bonus', value: bonusType.conversion}
    ];
    searchBonusConfig: FormGroup = this.formBuilder.group({
        period: new FormControl(),
        bonusType: new FormControl(this.bonusTypes[0].value),
        bonusSettingIds: new FormControl(),
        campaignName: new FormControl(),
        campaignId: new FormControl(),
        periodBase: new FormControl(periodBase.occurrenceDate),
        siteName: new FormControl(),
        siteIds: new FormControl(),
        selectedStatuses: new FormControl(this.selectedStatuses)
    });

    bonusProps: BonusProps = {
        conversionStatuses: this.conversionStatuses,
        showFilterStatus: this.showFilterStatus,
        selectedStatusLabels: this.selectedStatusLabels,
        getConditions: this.getConditions.bind(this),
        countries: this.countries,
        selectedCountryCode: this.selectedCountryCode,
        zoneId: this.zoneId
    };

    fixedBonusTotalCount: number;
    conversionBonusTotalCount: number;
    fixedBonusConditions: BonusReportConditions;
    conversionBonusConditions: BonusReportConditions;
    hasPermission: boolean = false;
    readonly noPermissionMessage: string = "You do not have permission.";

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
        protected dialog: MatDialog,
        protected formBuilder: FormBuilder,
        public fn: SharedFunctions
    ) {
        super(dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService, emailService,
            permissionService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.permissionService.hasPermission(Permissions.viewBonusReport).subscribe(
            hasPermission => {
                if (hasPermission) {
                    this.hasPermission = hasPermission;
                    this.initConditions();
                    this.initDateRangePicker(this.getConditions().fromDate, this.getConditions().toDate, dailyReportMaxDays);
                    this.getActiveCountriesAndSetDefaultSelectedCountryCode();
                } else {
                    this.isLoading = false;
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
        this.campaignKeyword$.pipe(
            filter(keyword => keyword && keyword.length > 0),
            debounceTime(this.dueTime),
            distinctUntilChanged(),
            tap(() => this.campaignLoading = true),
        ).subscribe(keyword => {
            this.loadCampaigns(keyword);
        });
        this.siteKeyword$.pipe(
            filter(keyword => keyword && keyword.length > 0),
            debounceTime(this.dueTime),
            distinctUntilChanged(),
            tap(() => this.siteLoading = true),
        ).subscribe(keyword => {
            this.loadSites(keyword);
        });
    }

    showFilterStatuses(): void {
        this.bonusProps.showFilterStatus = this.showFilterStatus;
    }

    prepareReportConditions() {
        this.conditions.countryCode = this.selectedCountryCode;
        this.conditions.selectedCountryCode = this.selectedCountryCode;
        this.conditions.selectedBonusType = this.searchBonusConfig.value.bonusType;
        this.conditions.selectedStatuses = this.checkboxFilterPipe.transform(this.searchBonusConfig.value.selectedStatuses);
        this.conditions.selectedPeriodBase = this.searchBonusConfig.value.periodBase;
        this.conditions.siteIds = this.searchBonusConfig.value.siteIds;
        this.conditions.campaignIds = this.searchBonusConfig.value.campaignId;
        this.conditions.bonusSettingIds = this.searchBonusConfig.value.bonusSettingIds;
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform(this.selectedCampaignNames, apiParamValueSeparator);
        this.conditions.selectedSites = this.itemValuesPipe.transform(this.selectedSiteNames, apiParamValueSeparator);
        this.conditions.limit = this.currentPageSize;
        this.conditions.page = this.currentPage;
    }

    downloadBonusReport(): void {
        this.prepareReportConditions();
        this.showDownloadConfirmationPopup(this.getConditions());
    }

    handleSearch(): void {
        this.isLoading = true;
        if (this.searchBonusConfig.valid) {
            this.prepareReportConditions();
            this.isConversionBonus = this.conditions.selectedBonusType === bonusType.conversion;
            this.isFixedBonus = this.conditions.selectedBonusType === bonusType.fixed;
            this.isAllBonusType = this.conditions.selectedBonusType === bonusType.all;
            this.setConditionsForBonusType(this.conditions);
            if (this.isAllBonusType) {
                this.getConversionBonusReport(this.conversionBonusConditions);
                this.getFixedBonusReport(this.fixedBonusConditions);
            } else if (this.isConversionBonus) {
                this.getConversionBonusReport(this.conversionBonusConditions);
            } else if (this.isFixedBonus) {
                this.getFixedBonusReport(this.fixedBonusConditions);
            }
            this.showFilterStatuses();
            this.selectedStatusLabels = this.selectedStatuses.filter(item => item.value).map(item => {
                return item.name;
            });
            this.bonusProps.selectedStatusLabels = this.selectedStatusLabels;
        }
    }

    isEmptyData(): boolean {
        const isFixedBonusEmpty = this.fixedBonusTotalCount === 0;
        const isConversionBonusEmpty = this.conversionBonusTotalCount === 0;
        if (this.isAllBonusType) {
            return isFixedBonusEmpty && isConversionBonusEmpty;
        }
        if (this.isConversionBonus) {
            return isConversionBonusEmpty;
        }
        if (this.isFixedBonus) {
            return isFixedBonusEmpty;
        }
    }

    setConditionsForBonusType(condition: BonusReportConditions): void {
        this.fixedBonusConditions = {...condition, selectedBonusType: bonusType.fixed};
        this.conversionBonusConditions = {...condition, selectedBonusType: bonusType.conversion};
    }

    getFixedBonusReport(conditions: BonusReportConditions): void {
        this.zoneId = this.findZoneId();
        this.reportService.getBonusReport(conditions, this.zoneId).subscribe((response: BonusReportResponse) => {
                this.fixedBonusItems = response.reports;
                this.fixedBonusTotalCount = response.totalCount;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
                this.fn.processError(error, 3, ['response-fail']);
            });
    }

    getConversionBonusReport(conditions: BonusReportConditions): void {
        this.reportService.getBonusReport(conditions, this.findZoneId()).subscribe((response: BonusReportResponse) => {
                this.conversionBonusItems = response.reports;
                this.conversionBonusTotalCount = response.totalCount;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
                this.fn.processError(error, 3, ['response-fail']);
            });
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate(this.momentService.getMomentStartDateOfThisMonth());
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new BonusReportConditions(fromDate, toDate);
    }

    getConditions(): BonusReportConditions {
        return this.conditions;
    }
}
