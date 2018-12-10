import { BaseReportComponent } from './base-report.component';
import { DateRangePickerService, MomentService, MerchantAccountService,
    PublisherAccountService, CampaignService,
    SiteService, ReportService, GoogleChartsService,
    CategoryService, CheckboxService } from '../../shared/services';
import { LocalizationService } from '../../shared/services/common/localization.service';
import { FileService } from '../../shared/services/common/file.service';

export class DateBasedReportComponent extends BaseReportComponent {
    dateRangePicker: any;
    compareDateRangePicker: any;
    isInDateRangeComparison: boolean;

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
        protected checkboxService: CheckboxService) {
        super( localizationService, fileService, merchantAccountService, publisherAccountService, campaignService, siteService, reportService, googleChartsService, categoryService, checkboxService );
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

    onCompareDateRangeSelected( momentRange: any ): void {
        this.conditions.compareFromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.compareToDate = this.momentService.formatDate( momentRange.end );
    }
}
