import { Component, OnInit } from '@angular/core';
import { CampaignSummary, ConversionReportConditions, ConversionReportDetails, CountryService, ItemGroup, LocalizationService, ReportService, SiteService, apiParamValueSeparator, exportFileLocalizationNames, localStorageName, pageSizes, periodExportLocalizationNames, tablePageSizes } from 'src/app/shared';

@Component({
  selector: 'app-campaign-summary',
  templateUrl: './campaign-summary.component.html',
  styleUrls: ['./campaign-summary.component.css']
})
export class CampaignSummaryComponent implements OnInit {
  conversionCampaignSummaries: CampaignSummary[];
  conditions: ConversionReportConditions;
  currentPageSize: number = tablePageSizes[0];
  currentPage: number;
  currentPageData: CampaignSummary[];
  firstText: string = 'First';
  lastText: string = 'Last';
  showFrom: number = 0;
  showTo: number = 0;
  isChecked: boolean = false;
  pageSizes = pageSizes;
  selectedPageSize: ItemGroup = this.pageSizes[0];
  allComplete: boolean = false;
  allItemsCount: number;
  totalReward: number = 0;
  totalConversionsCount: number = 0;
  isPostbackEnabled: boolean = false;
  isLoading: boolean;
  isFailed: boolean;
  zoneId: string;
  constructor(protected reportService: ReportService, protected siteService: SiteService, protected countryService: CountryService, protected localizationService: LocalizationService) { console.log("cdcdc")}

  ngOnInit() {
    this.reportService.conditionObservable$.subscribe(value => this.conditions = value);
    this.loadZoneId();
    this.setPage(1);
    console.log("aaa");
  }

  setAll(completed: boolean) {
    this.allComplete = completed;
    this.isChecked = completed;
    if (this.conversionCampaignSummaries == null) {
      return;
    }
    this.conversionCampaignSummaries.forEach((t) => t.completed = completed);
  }
  updateAllComplete() {
    this.allComplete = this.conversionCampaignSummaries != null && this.conversionCampaignSummaries.every((t) => t.completed);
    this.isChecked = this.conversionCampaignSummaries != null && this.conversionCampaignSummaries.some(summary => summary.completed);
  }


  onPageSizeChanged(selectedPageSize: ItemGroup) {
    this.selectedPageSize = selectedPageSize;
    let pageSize = this.selectedPageSize.value as number;
    this.setTablePageSize(pageSize);
  }

  someComplete() {
    if (this.conversionCampaignSummaries == null) {
      return false;
    }
    return (
      this.conversionCampaignSummaries.filter((t) => t.completed).length > 0 && !this.allComplete
    );
  }

  setTablePageSize(size: number): void {
    this.currentPageSize = size;
}

setPage(pageNo: number): void {
    this.currentPage = pageNo;
    this.setCurrentPageData();
};

  setCurrentPageData() {
    this.reportService.getConversionCampaignSummaryReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId, this.currentPage, this.currentPageSize).subscribe(
      (conversionReportDetails: ConversionReportDetails) => {
        localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
        this.conversionCampaignSummaries = conversionReportDetails.campaignSummaries;
        this.currentPageData = this.conversionCampaignSummaries;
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
    let conversionCampaignIdsSelected = this.conversionCampaignSummaries.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.campaignId);
    let customerTypes = this.conversionCampaignSummaries.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.customerType ? campaignSummary.customerType : 'EMPTY');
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
  pageChanged(event: any): void {
    if (this.currentPage != event.currentPage) {
      this.setPage(event.currentPage);
    }
  };

  setPagination() {
    let pageSize = this.selectedPageSize.value as number;
    this.showFrom = (this.currentPage - 1) * pageSize + 1;
    this.showTo = (this.showFrom + pageSize - 1) > this.allItemsCount ? this.allItemsCount : (this.showFrom + pageSize - 1);
    this.allComplete = false;
    this.isChecked = false;
  }

  loadZoneId() {
    this.isLoading = true;
    this.countryService.getZoneId().subscribe(
      (zoneId: string) => {
        this.zoneId = zoneId;
        this.isLoading = false;
      },
      error => {
        this.isFailed = true;
        this.isLoading = false;
      })
  }
}
