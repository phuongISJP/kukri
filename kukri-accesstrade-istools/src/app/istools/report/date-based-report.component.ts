import { ReportConditions} from '../../shared/models';
import { BaseReportComponent } from './base-report.component';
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
} from '../../shared/services';

export abstract class DateBasedReportComponent<M, C extends ReportConditions> extends BaseReportComponent<M, C> {
    dateRangePicker: any;
    compareDateRangePicker: any;
    isInDateRangeComparison: boolean;
    currencyCode: string;

    constructor(
        protected dateRangePickerService: DateRangePickerService,
        protected momentService: MomentService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
        protected merchantAccountService: MerchantAccountService,
        protected publisherAccountService: PublisherAccountService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected reportService: ReportService,
        protected googleChartsService: GoogleChartsService,
        protected categoryService: CategoryService,
        protected checkboxService: CheckboxService,
        protected publisherAgencyService: PublisherAgencyService,
        protected countryService: CountryService,
        protected emailService: EmailService,
        protected permissionService: PermissionService) {
        super( localizationService, fileService, merchantAccountService, publisherAccountService, campaignService, siteService, reportService, googleChartsService, categoryService, checkboxService, publisherAgencyService, countryService, emailService, permissionService);
    }

    initDateRangePicker( fromDate: string, toDate: string, dailyReportMaxDays: number ): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, dailyReportMaxDays );
    }

    initComparisonDateRangePicker( compareFromDate: string, compareToDate: string, dailyReportMaxDays: number ): void {
        this.compareDateRangePicker = this.dateRangePickerService.generateOptions( compareFromDate, compareToDate, dailyReportMaxDays );
    }

    onDateRangeSelected( momentRange: any ): void {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }
}
