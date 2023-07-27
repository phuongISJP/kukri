import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import {
  CampaignSummary,
  ConversionReportConditions,
  ConversionReportDetails,
  CountryService,
  ItemGroup,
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
  styleUrls: ['./campaign-summary.component.scss'],

})
export class CampaignSummaryComponent extends BasePaginationComponent<CampaignSummary> implements OnInit{
  @Input() conditions: ConversionReportConditions;
  @Input() isDefaultResult: boolean;
  @Output() onChangeSummaryCount = new EventEmitter<any>();
  @Output() onDetails = new EventEmitter<any>();
  currentPageData: CampaignSummary[];
  isPostbackEnabled: boolean = false;
  isLoading: boolean;
  isFailed: boolean;
  zoneId: string;
  constructor(private reportService: ReportService,
    private siteService: SiteService,
    private countryService: CountryService,
    private localizationService: LocalizationService) {
    super();
  }

  ngOnInit() {
    this.reportService.onTriggerCampaignSummary().subscribe(isTrigger => {
      if(isTrigger){
        this.currentPageData = [];
        this.loadZoneId();
        this.setPage(this.currentPage);
      }
    })
  }

  setCurrentPageData() {
    this.isLoading = true;
    this.conditions.page = this.currentPage;
    this.conditions.limit = this.selectedPageSize.value as number;
    this.reportService.getConversionCampaignSummaryReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId, this.currentPage, this.currentPageSize).subscribe(
      (conversionReportDetails: ConversionReportDetails) => {
        localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
        this.data = conversionReportDetails.campaignSummaries;
        this.currentPageData = this.data;
        this.onChangeSummaryCount.emit({ totalConversionsCount: conversionReportDetails.conversionCount, totalReward: conversionReportDetails.totalReward });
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
    const conversionCampaignIdsSelected = this.data.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.campaignId);
    const customerTypes = this.data.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.customerType ? campaignSummary.customerType : 'EMPTY');
    const localizationParameters: { [key: string]: string } = {};
    localizationParameters[periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
    localizationParameters[periodExportLocalizationNames.periodTo] = this.conditions.toDate;
    this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
      fileName => {
        this.reportService.exportConversionReportData(
          this.siteService.getCurrentSiteId(),
          this.conditions,
          conversionCampaignIdsSelected.join(apiParamValueSeparator),
          customerTypes.join(apiParamValueSeparator),
          this.zoneId,
          localStorage.getItem(localStorageName.locale), fileName).subscribe(
            success => {},
            error => {
              this.isFailed = true;
            })
      });
  }

  onPageSizeChanged(selectedPageSize: ItemGroup) {
    this.selectedPageSize = selectedPageSize;
    let pageSize = this.selectedPageSize.value as number;
    this.setTablePageSize(pageSize);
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

  redirectTo(campaignId: number, customerType: string, campaignName: string) {
    this.reportService.setCampaignDetail({campaignId, customerType, campaignName})
    this.onDetails.emit({ campaignId, customerType });
  }
}
