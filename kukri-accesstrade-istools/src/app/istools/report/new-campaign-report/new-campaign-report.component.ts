import { Component } from '@angular/core';
import {
    apiParamValueSeparator,
    campaignReportTableColumnNamesByConfirmationDate,
    campaignReportTableColumnNamesByConversionDate,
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
    CampaignReportConditions,
    CampaignReportItem,
} from '../../../shared/models';
import { DateBasedReportComponent } from '../date-based-report.component';
import { CheckboxFilterPipe, ItemValuesPipe, ItemNamesPipe } from '../../../shared/pipes';
import { debounceTime, distinctUntilChanged, filter, tap } from "rxjs/operators";

@Component( {
    selector: 'app-campaign-report',
    templateUrl: './new-campaign-report.component.html'
})

export class NewCampaignReportComponent extends DateBasedReportComponent<CampaignReportItem, CampaignReportConditions> {

    callDrawTable = () => this.drawTable();

    constructor(
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected checkboxService: CheckboxService,
        protected checkboxFilterPipe: CheckboxFilterPipe,
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected reportService: ReportService,
        protected googleChartsService: GoogleChartsService,
        protected categoryService: CategoryService,
        protected publisherAgencyService: PublisherAgencyService,
        private itemValuesPipe: ItemValuesPipe,
        private itemNamesPipe: ItemNamesPipe,
        protected countryService: CountryService,
        protected emailService: EmailService,
        protected permissionService: PermissionService
        ) {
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
        this.initConversionStatuses();

        this.publisherKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime),
            distinctUntilChanged(),
            tap( () => this.publisherNameLoading = true ),
        ).subscribe( keyword =>
            this.loadPublishers( keyword ) );
        this.siteKeyword$.pipe(
            filter(keyword => keyword && keyword.length > 0),
            debounceTime(this.dueTime),
            distinctUntilChanged(),
            tap(() => this.siteLoading = true),
        ).subscribe(keyword => {
            this.loadSites(keyword);
        });
        this.merchantKeyword$.pipe(
            filter(keyword => keyword && keyword.length > 0),
            debounceTime(this.dueTime),
            distinctUntilChanged(),
            tap(() => this.merchantNameLoading = true),
        ).subscribe(keyword => {
            this.loadMerchants(keyword);
        });
        this.campaignKeyword$.pipe(
            filter(keyword => keyword && keyword.length > 0),
            debounceTime(this.dueTime),
            distinctUntilChanged(),
            tap(() => this.campaignLoading = true),
        ).subscribe(keyword => {
            this.loadCampaigns(keyword);
        });
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new CampaignReportConditions( fromDate, toDate );
        this.loadNonEmptySiteTypes();
        this.loadCategories();
        this.loadCampaignTypes();
        this.loadCampaignStatuses();
    }

    downloadReport(): void {
        this.prepareReportConditions();
        this.conditions.selectedSiteTypes = this.itemNamesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator );
        this.showDownloadConfirmationPopup( this.getConditions() );
    }

    showReport(): void {
        this.loadReport( this.callDrawTable );
    }

    getConditions(): CampaignReportConditions {
        return this.conditions;
    }

    loadReport( doNext ): void {
        this.isFailed = false;
        this.prepareReportConditions();

        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.tableColumnNames = campaignReportTableColumnNamesByConversionDate;
        } else {
            this.tableColumnNames = campaignReportTableColumnNamesByConfirmationDate;
        }

        this.loadReportItems( this.reportService.getNewCampaignReport( this.conditions, this.findZoneId() ), doNext);
     }

    exportCampaignReportToCSV(): void {
        this.summary.campaignId = this.localizationService.localize( 'TOTAL' ) + ':';
        this.exportTableToCSV( this.reportItems.concat( this.summary ), this.tableColumnNames,
            this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.campaignReport );
    }

    prepareReportConditions() {
        this.conditions.selectedCountryCode = this.selectedCountryCode;
        this.conditions.selectedPublishers = this.itemValuesPipe.transform( this.selectedPublisherNames, apiParamValueSeparator );
        this.conditions.selectedSites = this.itemValuesPipe.transform( this.selectedSiteNames, apiParamValueSeparator );
        this.conditions.selectedSiteTypes = this.itemValuesPipe.transform( this.selectedSiteTypes, apiParamValueSeparator );
        this.conditions.selectedSiteCategories = this.itemValuesPipe.transform( this.selectedSiteCategories, apiParamValueSeparator );
        this.conditions.selectedMerchants = this.itemValuesPipe.transform( this.selectedMerchantNames, apiParamValueSeparator );
        this.conditions.selectedCampaigns = this.itemValuesPipe.transform( this.selectedCampaignNames, apiParamValueSeparator );
        this.conditions.selectedCampaignTypes = this.checkboxFilterPipe.transform( this.campaignTypes );
        this.conditions.selectedCampaignCategories = this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator );
        this.conditions.selectedCampaignStatuses = this.checkboxFilterPipe.transform( this.campaignStatuses );
        this.conditions.selectedStatuses = this.checkboxFilterPipe.transform( this.conversionStatuses );
    }
}