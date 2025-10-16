import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';

import { DropdownPosition } from '@ng-select/ng-select';
import { Store } from '@ngrx/store';
import { forkJoin, Observable } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AppState } from '../../../../../store/app.state';
import { selectIsLoadingLargeReport } from '../../../../../store/selectors/report.selectors';
import { updateIsLoadedReport, updateIsLoadingLargeReport } from '../../../../../store/actions/report.actions';
import { TakeUntilDestroy } from '../../../../../shared/decorators';
import { MatDialog } from "@angular/material/dialog";
import { accepted, apiParamValueSeparator, CampaignSummary, cancel, ConfirmDialogComponent, ConversionReportConditions, ConversionReportDetails, CountryService, exportFileLocalizationNames, FileService, LocalizationService, localStorageName, periodExportLocalizationNames, PublisherAccountService, ReportService, SiteService } from '../../../../../shared';
import { BasePaginationComponent } from '../../../../../shared/components/base-pagination.component';

@Component({
  selector: 'app-campaign-summary',
  templateUrl: './campaign-summary.component.html',
  styleUrls: ['./campaign-summary.component.scss'],

})
@TakeUntilDestroy
export class CampaignSummaryComponent extends BasePaginationComponent<CampaignSummary> implements OnInit, OnDestroy {
  @Input() conditions: ConversionReportConditions;
  @Input() isDefaultResult: boolean;
  @Input() campaignCount: number;
  @Output() onChangeSummaryCount = new EventEmitter<any>();
  @Output() onDetails = new EventEmitter<any>();
  @Output() isEmptyData = new EventEmitter<boolean>();
  @Output() downloadAllReport = new EventEmitter<void>();

  currentPageData: CampaignSummary[];
  isPostbackEnabled: boolean = false;
  isLoading: boolean;
  isFailed: boolean = false;
  zoneId: string;
  dropdownPosition: DropdownPosition = 'top';

  email = '';
  isLoadingLargeReport = false;
  isTimeOutExportCsv = false;
  private componentDestroy: () => Observable<unknown>;

  constructor(
    private reportService: ReportService,
    private siteService: SiteService,
    private countryService: CountryService,
    private localizationService: LocalizationService,
    private readonly dialog: MatDialog,
    private readonly publisherAccountService: PublisherAccountService,
    private readonly store: Store<AppState>,
    private readonly fileService: FileService,
  ) {
    super();
    this.selectedPageSize = this.currentPageSize;
  }

  ngOnInit() {

    this.reportService.onTriggerCampaignSummary().subscribe(isTrigger => {
      if (isTrigger) {
        this.currentPageData = [];
        this.loadZoneId();
        this.setPage(this.currentPage);
      }
    });

    this.publisherAccountService.getEmail().pipe(takeUntil(this.componentDestroy())).subscribe(email => {
      this.email = email;
    });
    this.store.select(selectIsLoadingLargeReport).subscribe(isLoadingLargeReport => {
      this.isLoadingLargeReport = isLoadingLargeReport;
    });
  }

  ngOnDestroy() {
  }

  setCurrentPageData() {
    this.isLoading = true;
    this.conditions.page = this.currentPage;
    this.conditions.limit = this.currentPageSize;
    this.reportService.getConversionCampaignSummaryReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId, this.currentPage, this.currentPageSize).subscribe(
      (conversionReportDetails: ConversionReportDetails) => {
        this.store.dispatch(updateIsLoadedReport({ isLoadedReport: true }));
        this.store.dispatch(updateIsLoadingLargeReport({ isLoadingLargeReport: false }));
        localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
        this.data = conversionReportDetails.campaignSummaries;
        this.currentPageData = this.data;
        this.isEmptyData.emit(this.data.length == 0);
        this.onChangeSummaryCount.emit({
          totalConversionsCount: conversionReportDetails.conversionCount,
          totalReward: conversionReportDetails.totalReward,
          campaignCount: conversionReportDetails.campaignCount,
        });
        this.allItemsCount = conversionReportDetails.campaignCount;
        this.isPostbackEnabled = conversionReportDetails.isPostbackEnabled;
        this.setPagination();
        this.isFailed = false;
        this.isLoading = false;
      },
      error => {
        this.isFailed = true;
        this.isLoading = false;
      }
    );
  }

  pageChanged($event) {
    this.conditions.page = $event;
    this.setPage($event);
  }

  onPageSizeChanged($event: number) {
    this.currentPageSize = $event;
    this.selectedPageSize = $event;
    this.currentPage = 1;
    this.conditions.page = 1;
    this.setPage(1);
  }

  exportConversionReportDataToCSV() {
    this.showLoadingBtn = true;
    this.isTimeOutExportCsv = false;
    if (this.data == null) {
      this.showLoadingBtn = false;
      return;
    }
    const conversionCampaignIdsSelected = this.data.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.campaignId);
    const customerTypes = this.data.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.customerType ? campaignSummary.customerType : 'EMPTY');
    const localizationParameters: { [key: string]: string } = {};
    localizationParameters[periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
    localizationParameters[periodExportLocalizationNames.periodTo] = this.conditions.toDate;

    this.conditions.siteId = this.siteService.getCurrentSiteId();

    this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
      fileName => {
        this.reportService.exportConversionReportData(
          this.siteService.getCurrentSiteId(),
          this.conditions,
          conversionCampaignIdsSelected.join(apiParamValueSeparator),

          this.zoneId,
          localStorage.getItem(localStorageName.locale), fileName).subscribe(
            success => {
              this.showLoadingBtn = false;
            },
            error => {
              if (error.name === 'TimeoutError') {
                this.isTimeOutExportCsv = true;
              } else {
                this.isFailed = true;
              }
              this.showLoadingBtn = false;
            });
      });
  }

  onDownloadAll() {
    localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
    forkJoin([
      this.localizationService.localizeWithParameters(
        exportFileLocalizationNames.downloadAllDescription,
        { email: this.email },
      ),
      this.localizationService.localizeWithParameters(
        exportFileLocalizationNames.downloadAllTitle,
        { number: this.campaignCount },
      ),
    ]).subscribe(([description, title]) => {
      const dialogConfig = {
        data: {
          title,
          description,
          cancelText: cancel,
          confirmText: accepted,
        },
        width: '450px',
      };
      this.dialog.open(ConfirmDialogComponent, dialogConfig).afterClosed().subscribe(data => {
        if (data) {
          this.downloadAllReport.emit();
        }
      });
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

  redirectTo(campaignId: number, customerType: string, campaignName: string) {
    this.reportService.setCampaignDetail({ campaignId, customerType, campaignName })
    this.onDetails.emit({ campaignId, customerType });
  }

  onSendLink() {
    this.isLoading = false;
    this.downloadAllReport.emit();
  }

  getSelectedCount(): number {
    if (!this.currentPageData) return 0;
    return this.currentPageData.filter(campaign => campaign.completed).length;
  }



  getTotalConversions(): number {
    if (!this.currentPageData) return 0;
    return this.currentPageData
      .filter(campaign => campaign.completed)
      .reduce((total, campaign) => total + (campaign.conversionCount || 0), 0);
  }

  getTotalReward(): number {
    if (!this.currentPageData) return 0;
    return this.currentPageData
      .filter(campaign => campaign.completed)
      .reduce((total, campaign) => total + (campaign.totalReward || 0), 0);
  }



  trackByCampaignId(_index: number, campaign: CampaignSummary): number {
    return campaign.campaignId;
  }

  clearAllSelections(): void {
    if (this.currentPageData) {
      this.currentPageData.forEach(campaign => campaign.completed = false);
      this.updateAllComplete();
    }
  }

  /**
   * Generate a CSV file locally for a single campaign
   * @param campaign The campaign to export
   * @param event The click event
   */
  downloadSingleCampaign(campaign: CampaignSummary, event: Event): void {
    event.stopPropagation();
    this.exportSingleCampaignToCSV(campaign);
  }

  /**
   * Export a single campaign to CSV locally without making an API call
   * @param campaign The campaign data to export
   */
  exportSingleCampaignToCSV(campaign: CampaignSummary): void {
    const headers = [
      'Campaign ID',
      'Campaign Name',
      'Conversions',
      'Reward'
    ];

    const dataRow = [
      campaign.campaignId?.toString() || '-',
      campaign.campaignName || '-',
      campaign.conversionCount?.toString() || '0',
      campaign.totalReward?.toFixed(2) || '0.00'
    ];

    const csvData = [headers, dataRow];

    const localizationParameters: { [key: string]: string } = {};
    localizationParameters[periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
    localizationParameters[periodExportLocalizationNames.periodTo] = this.conditions.toDate;

    const sanitizedCampaignName = (campaign.campaignName || '').replace(/[^a-zA-Z0-9]/g, '_');
    const filename = `${sanitizedCampaignName}_report_${this.conditions.fromDate}_to_${this.conditions.toDate}`;

    this.fileService.downloadCSVFile(csvData, filename);
  }
}
