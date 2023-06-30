import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  CampaignSummary,
  ConversionReportConditions,
  ConversionReportDetails,
  CountryService,
  LocalizationService,
  ReportService, SiteService,
  apiParamValueSeparator,
  exportFileLocalizationNames,
  localStorageName,
  periodExportLocalizationNames
} from 'src/app/shared';
import { BasePaginationComponent } from 'src/app/shared/components/base-pagination.component';

@Component({
  selector: 'app-campaign-summary',
  templateUrl: './campaign-summary.component.html',
  styleUrls: ['./campaign-summary.component.scss']
})
export class CampaignSummaryComponent extends BasePaginationComponent<CampaignSummary> implements OnInit {
  conditions: ConversionReportConditions = new ConversionReportConditions();
  currentPageData: CampaignSummary[];
  totalReward: number = 0;
  totalConversionsCount: number = 0;
  isPostbackEnabled: boolean = false;
  isLoading: boolean;
  isFailed: boolean;
  zoneId: string;
  constructor(private reportService: ReportService,
    private siteService: SiteService,
    private countryService: CountryService,
    private localizationService: LocalizationService,
    private route: ActivatedRoute,
    private router: Router) {
    super();
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.conditions.fromDate = params['fromDate'];
      this.conditions.toDate = params['toDate'];
      this.conditions.selectedConversionStatus = params['status'];
      this.conditions.selectedCampaignIds = params['campaignIds'];
      this.conditions.selectedPeriodBase = params['periodBase'];
      this.conditions.selectedCampaignNames = params['campaignNames'];
      this.conditions.invoiceNumber = params['invoiceNumber'];
      this.currentPage =  params['page'];
      this.currentPageSize =  params['limit'];
      this.loadZoneId();
      this.setPage(this.currentPage);
    });
  }

  setCurrentPageData() {
    this.isLoading = true;
    this.reportService.getConversionCampaignSummaryReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId, this.currentPage, this.currentPageSize).subscribe(
      (conversionReportDetails: ConversionReportDetails) => {
        localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
        this.data = conversionReportDetails.campaignSummaries;
        this.currentPageData = this.data;
        this.totalReward = conversionReportDetails.totalReward;
        this.totalConversionsCount = conversionReportDetails.conversionCount;
        this.allItemsCount = conversionReportDetails.campaignCount;
        this.isPostbackEnabled = conversionReportDetails.isPostbackEnabled;
        this.setPagination();
        this.isLoading = false;
      },
      error => {
        this.isFailed = true;
        this.isLoading = false;
      }
    );
  }

  exportConversionReportDataToCSV() {
    this.isLoading = true;
    let conversionCampaignIdsSelected = this.data.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.campaignId);
    let customerTypes = this.data.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.customerType ? campaignSummary.customerType : 'EMPTY');
    const localizationParameters: { [key: string]: string } = {};
    localizationParameters[periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
    localizationParameters[periodExportLocalizationNames.periodTo] = this.conditions.toDate;
    this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
      fileName => {
        this.reportService.exportConversionReportData(this.siteService.getCurrentSiteId(), this.conditions, conversionCampaignIdsSelected.join(apiParamValueSeparator), customerTypes.join(apiParamValueSeparator), this.zoneId, localStorage.getItem(localStorageName.locale), fileName).subscribe(
          success => {
            this.isLoading = false;
          },
          error => {
            this.isLoading = false;
          })
      });
  }

  loadZoneId() {
    this.countryService.getZoneId().subscribe(
      (zoneId: string) => {
        this.zoneId = zoneId;
      },
      error => {
        this.isFailed = true;
      })
  }

  redirectTo(campaignId: number, customerType: string) {
    this.router.navigate([`dashboard/sites/reports/conversion/campaign/${campaignId}`], {
      queryParams: {
        status: this.conditions.selectedConversionStatus,
        fromDate: this.conditions.fromDate,
        toDate: this.conditions.toDate,
        campaignIds: this.conditions.selectedCampaignIds,
        campaignNames: this.conditions.selectedCampaignNames,
        periodBase: this.conditions.selectedPeriodBase,
        invoiceNumber: this.conditions.invoiceNumber,
        customerType: customerType,
        page: this.currentPage,
        limit:this.currentPageSize
      }, replaceUrl: true
    });
  }
}
