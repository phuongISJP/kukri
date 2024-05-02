import { Component } from '@angular/core';
import {
    apiParamValueSeparator,
    dailyReportTableColumnNamesByConfirmationDate,
    dailyReportTableColumnNamesByConversionDate,
    exportFileLocalizationNames,
    maxOneYearPeriod
} from '../../../shared/constants';
import {
    CampaignService,
    CategoryService,
    CheckboxService,
    CountryService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService,
    EmailService,
    PermissionService
} from '../../../shared/services';
import {
    DailyReportConditions,
    DailyReportItem
} from '../../../shared/models';
import { DateBasedReportComponent } from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';
import { debounceTime, distinctUntilChanged, filter, tap } from "rxjs/operators";

@Component( {
    selector: 'app-daily-report',
    templateUrl: './daily-report.component.html'
})
export class DailyReportComponent extends DateBasedReportComponent<DailyReportItem, DailyReportConditions> {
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
        protected permissionService: PermissionService ) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService, emailService, permissionService );
    }

    ngOnInit(): void {
        this.getActiveCountriesAndSetDefaultSelectedCountryCode();
        this.enablePublisherType();
        this.initConditions();
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate, maxOneYearPeriod );
        this.loadNonEmptySiteTypes();
        this.loadCategories();
        this.loadCampaignTypes();
        this.loadCampaignStatuses();
        this.initConversionStatuses();

        this.publisherKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.publisherNameLoading = true ),
        ).subscribe( keyword => this.loadPublishers( keyword ) );

        this.siteKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.siteLoading = true ),
        ).subscribe( keyword => this.loadSites( keyword ) );

        this.merchantKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.merchantNameLoading = true ),
        ).subscribe( keyword => this.loadMerchants( keyword ) );

        this.campaignKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.campaignLoading = true ),
        ).subscribe( keyword => this.loadCampaigns( keyword ) );
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new DailyReportConditions( fromDate, toDate );
    }

    showReport(): void {
        this.isLoading = true;
        this.isFailed = false;

        this.conditions = Object.assign( this.conditions, {
            selectedCountryCode: this.selectedCountryCode,
            selectedStatuses:
            this.checkboxFilterPipe.transform( this.conversionStatuses ),
            selectedCampaignTypes:
            this.checkboxFilterPipe.transform( this.campaignTypes ),
            selectedCampaignStatuses:
            this.checkboxFilterPipe.transform( this.campaignStatuses ),
            selectedPublisherIds:
            this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator ),
            selectedMerchantIds:
            this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator ),
            selectedSiteIds:
            this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator ),
            selectedSiteTypes:
            this.itemValuesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator ),
            selectedSiteCategories:
            this.itemValuesPipe.transform( this.selectedSiteCategories, apiParamValueSeparator ),
            selectedCampaignIds:
            this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator ),
            selectedCampaignCategories:
            this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator )
        });

        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.tableColumnNames = dailyReportTableColumnNamesByConversionDate;
        } else {
            this.tableColumnNames = dailyReportTableColumnNamesByConfirmationDate;
        }
        this.loadReportItems( this.reportService.getDailyReport( this.conditions, this.findZoneId() ), this.doNext );
    }

    exportDailyReportToCSV(): void {
        this.summary.date = this.localizationService.localize( 'TOTAL' ) + ':';
        this.exportTableToCSV( this.reportItems.concat( this.summary ), this.tableColumnNames,
            this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.dailyReport );
    }

    getTableOption(): void {
        this.tableOption = 1;
    }

    doNext = () => {
        this.getTableOption();
        this.drawTable();
    }
}