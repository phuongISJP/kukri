import { Component, OnInit } from "@angular/core";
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
} from "../../../shared/services";
import {
    apiParamValueSeparator,
    conversionStatusNames as CONVERSION_STATUS_NAMES,
    exportFileLocalizationNames,
    maxOneYearPeriod,
    notSelectedItem,
    periodBase as PERIOD_BASE,
    reportHeaderByConfirmationDate,
    reportHeaderByConversionDate
} from "../../../shared/constants";
import { DateBasedReportComponent } from "../date-based-report.component";
import {
    SiteReportConditions,
    SiteReportItem
} from "../../../shared/models/";
import { CheckboxFilterPipe, ItemValuesPipe } from "../../../shared/pipes/";
import { debounceTime, distinctUntilChanged, filter, tap } from "rxjs/operators";
@Component( {
    templateUrl: 'site-report.component.html'
})

export class SiteReportComponent extends DateBasedReportComponent<SiteReportItem, SiteReportConditions> implements OnInit {
    periodBase = PERIOD_BASE;
    conversionStatusNames = CONVERSION_STATUS_NAMES;

    constructor( protected dateRangePickerService: DateRangePickerService,
        protected momentService: MomentService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected checkboxFilterPipe: CheckboxFilterPipe,
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected reportService: ReportService,
        protected googleChartsService: GoogleChartsService,
        protected categoryService: CategoryService,
        protected checkboxService: CheckboxService,
        protected publisherAgencyService: PublisherAgencyService,
        private itemValuesPipe: ItemValuesPipe,
        protected countryService: CountryService,
        protected emailService: EmailService,
        protected permissionService: PermissionService) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService, checkboxService,
            publisherAgencyService, countryService, emailService, permissionService );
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
        this.loadPublisherAgency();
        this.selectedPublisherAgency = notSelectedItem;
        this.initConversionStatuses();

        this.publisherKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.publisherNameLoading = true ),
        ).subscribe( keyword =>
            this.loadPublishers( keyword ) );
        this.siteKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.siteLoading = true ),
        ).subscribe( keyword => {
            this.loadSites( keyword );
        } );
        this.merchantKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.merchantNameLoading = true ),
        ).subscribe( keyword => {
            this.loadMerchants( keyword );
        } );
        this.campaignKeyword$.pipe(
            filter( keyword => keyword && keyword.length > 0 ),
            debounceTime( this.dueTime ),
            distinctUntilChanged(),
            tap( () => this.campaignLoading = true ),
        ).subscribe( keyword => {
            this.loadCampaigns( keyword );
        } );
    }

    showReport() {
        this.isLoading = true;
        this.isFailed = false;
        this.prepareReportConditions();
        this.setTableColumnNames();
        this.loadReportItems( this.reportService.getSiteReport( this.conditions, this.findZoneId() ), this.doNext );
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

    setTableColumnNames() {
        if ( this.conditions.selectedPeriodBase == this.periodBase.conversionDate ) {
            this.tableColumnNames = reportHeaderByConversionDate;
        } else {
            this.tableColumnNames = reportHeaderByConfirmationDate;
        }
    }

    exportReportToCSV(): void {
        this.summary.siteName = this.localizationService.localize( 'TOTAL' ) + ':';
        this.exportTableToCSV( this.reportItems.concat( this.summary ), this.tableColumnNames,
            this.conditions.fromDate, this.conditions.toDate, exportFileLocalizationNames.siteReport );
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new SiteReportConditions( fromDate, toDate );
    }

    initDateRangePicker( fromDate: string, toDate: string, maxPeriodDays: number ): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, maxPeriodDays );
    }

    concatenatePublisherName(): void {
        this.reportItems.forEach( item => {
            let firstName: string = item.publisherFirstName ? item.publisherFirstName : "";
            let lastName: string = item.publisherLastName ? item.publisherLastName : "";
            item.publisherName = firstName + ' ' + lastName;
        });
    }

    doNext = () => {
        this.concatenatePublisherName();
        this.drawTable();
    };

    downloadReport() {
        this.prepareReportConditions();
        this.showDownloadConfirmationPopup( this.conditions );
    }

    confirmSiteReportDownloadProcess( isConfirmed: boolean ) {
        this.isLoading = true;
        if ( isConfirmed ) {
            this.isShowDownloadConfirmationPopup = false;
            this.reportService.requestSiteReportForAsyncExport( this.conditions, this.findZoneId() )
                .subscribe(
                    success => {
                        this.isLoading = false;
                        this.setDownloadProcessInformationPopConfiguration();
                    },
                    error => {
                        this.isLoading = false;
                        this.setDownloadFailPopupConfiguration( error );
                    } );
        } else {
            this.isLoading = false;
            this.isShowDownloadConfirmationPopup = false;
        }
    }
}
