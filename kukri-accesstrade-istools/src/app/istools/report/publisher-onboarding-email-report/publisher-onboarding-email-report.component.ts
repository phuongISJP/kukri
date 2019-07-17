import { Component, OnInit } from '@angular/core';
import {
    notSelectedItem,
    maxOneYearPeriod,
    publisherOnboardingEmailReportTableColumnNames,
    EmailType,
    EmailTypes
} from '../../../shared/constants';
import {
    Checkbox,
    GoogleTableOptions,
    PublisherOnboardingEmailReport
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
    SiteService
} from '../../../shared/services';
import {
    PublisherOnboardingEmailReportConditions
} from '../../../shared/models';
import { CheckboxFilterPipe, ItemValuesPipe } from '../../../shared/pipes';
import { DateBasedReportComponent } from '../date-based-report.component';

@Component({
  templateUrl: './publisher-onboarding-email-report.component.html',
})
export class PublisherOnboardingEmailReportComponent extends DateBasedReportComponent {
    conditions: PublisherOnboardingEmailReportConditions;
    reportData: PublisherOnboardingEmailReport[];
    tableOptions: GoogleTableOptions;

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
            protected countryService: CountryService ) {
            super( dateRangePickerService, momentService, localizationService, fileService,
                merchantAccountService, publisherAccountService, campaignService,
                siteService, reportService, googleChartsService, categoryService,
                checkboxService, publisherAgencyService, countryService );
        }

  ngOnInit() {
      this.getCountriesAndSetDefaultSelectedCountryCode();
      this.initConditions();
      this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate, maxOneYearPeriod);
      this.loadPublisherAgency();
      this.selectedPublisherAgency = notSelectedItem;
  }

  initConditions(): void {
      let fromDate: string = this.momentService.getDateDaysBefore( 30 );
      let toDate: string = this.momentService.getDateToday();
      this.conditions = new PublisherOnboardingEmailReportConditions( fromDate, toDate );
  }

  showReport(): void {
      this.isLoading = true;
      this.isFailed = false;

      this.conditions.countryCode = this.selectedCountryCode;
      this.reportService.getPublisherOnboardingEmailReport( this.conditions, this.findZoneId() ).subscribe(
          ( publisherOnboardingEmailReports: PublisherOnboardingEmailReport[] ) => {
              this.reportData = this.convertEmailTypeName(publisherOnboardingEmailReports);
              this.isLoading = false;

              this.drawTable();
          }, error => {
              this.reportData = [];
              this.processError( error );
          }
      );
  }

  convertEmailTypeName(reports: PublisherOnboardingEmailReport[]): PublisherOnboardingEmailReport[] {
      const emailReports: PublisherOnboardingEmailReport[] = [];
      for (let report of reports) {
          emailReports.push( new PublisherOnboardingEmailReport(
                  EmailTypes[EmailType[report.emailType]], report.sendCount, report.openCount,
                  report.openRate, report.clickCount, report.clickRate ) );
      }
      return emailReports;
  }

  drawTable(): void {
      this.tableOptions = this.googleChartsService.getTableOptions( this.reportData, publisherOnboardingEmailReportTableColumnNames );
  }
}
