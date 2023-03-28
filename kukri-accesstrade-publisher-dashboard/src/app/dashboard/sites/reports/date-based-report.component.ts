import { BaseReportComponent } from './base-report.component';
import {
    CreativeService,
    SiteService,
    CampaignService,
    DateRangePickerService,
    MomentService,
    ReportService,
    LocalizationService,
    FileService,
    CountryService,
    PublisherAccountService
} from '../../../shared/services';
import { GoogleChartsService } from "../../../shared/services/common/google-charts.service";

export class DateBasedReportComponent extends BaseReportComponent {
    dateRangePicker: any;
    compareDateRangePicker: any;
    isInDateRangeComparison: boolean;
    customCreativeStartDate: string;

    constructor(
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        protected dateRangePickerService: DateRangePickerService,
        protected momentService: MomentService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService ) {
        super( creativeService, siteService, campaignService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService );
    }
    
    initDateRangePicker( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
    }

    initDateRangePickerWithoutShowCalendar( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateOptionsForCustomCreativeSearch( fromDate, toDate, false );
    }

    initComparisonDateRangePicker( compareFromDate: string, compareToDate: string ) {
        this.compareDateRangePicker = this.dateRangePickerService.generateOptions( compareFromDate, compareToDate );
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }

    onCompareDateRangeSelected( momentRange: any ) {
        this.conditions.compareFromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.compareToDate = this.momentService.formatDate( momentRange.end );
    }
}