import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {
    notSelectedItem,
    maxOneYearPeriod,
    onboardingEmailReportTableColumnNames,
    EmailType,
    EmailTypes,
    defaultEmailReportPeriod,
    accountTypesForOnboardingEmailReport
} from '../../../shared/constants';
import {
    OnboardingEmailReport
} from '../../../shared/models';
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
    OnboardingEmailReportConditions
} from '../../../shared/models';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';
import { DateBasedReportComponent } from '../date-based-report.component';

@Component({
  templateUrl: './onboarding-email-report.component.html',
})
export class OnboardingEmailReportComponent extends DateBasedReportComponent<OnboardingEmailReport, OnboardingEmailReportConditions> {
    reportData: OnboardingEmailReport[];
    accountTypesForOnboardingEmailReport = accountTypesForOnboardingEmailReport;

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
            protected permissionService: PermissionService) {
        super( dateRangePickerService, momentService, localizationService, fileService,
            merchantAccountService, publisherAccountService, campaignService,
            siteService, reportService, googleChartsService, categoryService,
            checkboxService, publisherAgencyService, countryService, emailService, permissionService );
        }

  ngOnInit() {
      this.getActiveCountriesAndSetDefaultSelectedCountryCode();
      this.enablePublisherType();
      this.initConditions();
      this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate, maxOneYearPeriod);
      this.loadPublisherAgency();
      this.selectedPublisherAgency = notSelectedItem;
  }

  initConditions(): void {
      const fromDate: string = this.momentService.getDateDaysBefore( defaultEmailReportPeriod );
      const toDate: string = this.momentService.getDateToday();
      this.conditions = new OnboardingEmailReportConditions( fromDate, toDate );
  }

  showReport(): void {
      this.isLoading = true;
      this.isFailed = false;

      this.conditions.countryCode = this.selectedCountryCode;
      this.reportService.getOnboardingEmailReport( this.conditions ).subscribe(
          ( onboardingEmailReports: OnboardingEmailReport[] ) => {
              this.reportData = this.convertEmailTypeName(onboardingEmailReports);
              this.isLoading = false;

              this.drawTable();
          }, error => {
              this.reportData = [];
              this.processError( error );
          }
      );
  }

  convertEmailTypeName(reports: OnboardingEmailReport[]): OnboardingEmailReport[] {
      return reports.map(report => new OnboardingEmailReport(
              EmailTypes[EmailType[report.emailType]], report.sendCount, report.openCount,
              report.openRate, report.clickCount, report.clickRate ));
  }

  drawTable(): void {
      this.tableOptions = this.googleChartsService.getTableOptions( this.reportData, onboardingEmailReportTableColumnNames );
      this.tableOptions.options.cssClassNames = { 'tableCell': 'text-center' };
  }
}
