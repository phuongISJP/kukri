import { BaseReportComponent } from './base-report.component';
import {
    CreativeService,
    SiteService,
    CampaignService,
    DateRangePickerService,
    MomentService,
    GoogleChartsService,
    ReportService,
    LocalizationService,
    FileService,
    CountryService,
    PublisherAccountService
} from '../../../shared/services';

export class MonthBasedReportComponent extends BaseReportComponent {
    monthRangePicker: any;
    compareMonthRangePicker: any;
    isInMonthRangeComparison: boolean;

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

    initMonthRangePicker( fromMonth: string, toMonth: string ) {
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions( fromMonth, toMonth );
    }
    
    initComparisonMonthRangePicker( compareFromMonth: string, compareToMonth: string ) {
        this.compareMonthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions( compareFromMonth, compareToMonth );
    }

    onMonthRangeSelected( momentRange: any ) {
        this.conditions.fromMonth = this.momentService.formatMonth( momentRange.start );
        this.conditions.toMonth = this.momentService.formatMonth( momentRange.end );
    }

    onCompareMonthRangeSelected( momentRange: any ) {
        this.conditions.compareFromMonth = this.momentService.formatMonth( momentRange.start );
        this.conditions.compareToMonth = this.momentService.formatMonth( momentRange.end );
    }
}