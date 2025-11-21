import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

import { DropdownPosition } from '@ng-select/ng-select';
import { Store } from '@ngrx/store';
import { forkJoin, Observable } from 'rxjs';
import { takeUntil, tap } from 'rxjs/operators';
import { AppState } from '../../../../../store/app.state';
import { selectIsLoadingLargeReport } from '../../../../../store/selectors/report.selectors';
import { updateIsLoadedReport, updateIsLoadingLargeReport } from '../../../../../store/actions/report.actions';
import { TakeUntilDestroy } from '../../../../../shared/decorators';
import { MatDialog } from "@angular/material/dialog";
import { AlertsService, apiParamValueSeparator, CampaignSummary, ConversionReportConditions, ConversionReportDetails, CountryService, exportFileLocalizationNames, FileService, LocalizationService, localStorageName, periodExportLocalizationNames, PublisherAccountService, ReportService, SiteService, DownloadOption, DownloadMenuComponent, DownloadConfirmationModalComponent, sessionStorageName } from '../../../../../shared';
import { BasePaginationComponent } from '../../../../../shared/components/base-pagination.component';

@Component({
  selector: 'app-campaign-summary',
  templateUrl: './campaign-summary.component.html',
  styleUrls: ['./campaign-summary.component.scss'],

})
@TakeUntilDestroy
export class CampaignSummaryComponent extends BasePaginationComponent<CampaignSummary> implements OnInit, OnDestroy, AfterViewInit {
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
  storedFields = ''
  private downloadingCampaignIds: Set<number> = new Set<number>();

  email = '';
  isLoadingLargeReport = false;
  isTimeOutExportCsv = false;
  @ViewChild('downloadButton', { static: false }) downloadButton: ElementRef;
  @ViewChild('downloadMenu', { static: false }) downloadMenu: DownloadMenuComponent;
  private componentDestroy: () => Observable<unknown>;
  private timeoutId: any;
  private readonly MAX_CAMPAIGN_IDS = 100;

  constructor(
    private reportService: ReportService,
    private siteService: SiteService,
    private countryService: CountryService,
    private localizationService: LocalizationService,
    private readonly dialog: MatDialog,
    private readonly publisherAccountService: PublisherAccountService,
    private readonly store: Store<AppState>,
    private readonly fileService: FileService,
    private readonly alertService: AlertsService,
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

  ngAfterViewInit() {
    if (this.downloadMenu && this.downloadButton) {
      this.downloadMenu.triggerElement = this.downloadButton.nativeElement;
    }
  }

  ngOnDestroy() {
    this.downloadingCampaignIds.clear();
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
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

  /**
   * Unified method to export conversion report data for single or multiple campaigns
   * @param campaignIds Array of campaign IDs to export, or null for selected campaigns
   * @param options
   */
  private exportConversionReportData(campaignIds?: number[], options?: { suppressGlobalLoading?: boolean, onFinally?: () => void }): void {
    if (!options?.suppressGlobalLoading) {
      this.showLoadingBtn = true;
    }
    this.isTimeOutExportCsv = false;

    let campaignsToExport: number[];
    if (campaignIds) {
      campaignsToExport = campaignIds;
    } else {
      if (this.data == null) {
        if (!options?.suppressGlobalLoading) {
          this.showLoadingBtn = false;
        }
        options?.onFinally && options.onFinally();
        return;
      }
      campaignsToExport = this.data.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.campaignId);
    }

    if (campaignsToExport && campaignsToExport.length > 0) {
      this.conditions.selectedCampaignIds = campaignsToExport.join(apiParamValueSeparator);
    } else {
      console.warn('No campaign IDs to store for export');
    }

    const localizationParameters: { [key: string]: string } = {};
    localizationParameters[periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
    localizationParameters[periodExportLocalizationNames.periodTo] = this.conditions.toDate;
    this.conditions.siteId = this.siteService.getCurrentSiteId();

    this.loadSelectedFieldsFromStorage();

    this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
      fileName => {
        this.reportService.exportConversionReportData(
          this.siteService.getCurrentSiteId(),
          this.conditions,
          campaignsToExport.join(apiParamValueSeparator),
          this.zoneId,
          localStorage.getItem(localStorageName.locale),
          fileName
        ).subscribe(
          success => {
            delete this.conditions.selectedFields;
            if (!options?.suppressGlobalLoading) {
              this.showLoadingBtn = false;
              this.alertService.showSuccess('', this.localizationService.localize('REPORT_DOWNLOADED'));
            }
            options?.onFinally && options.onFinally();
          },
          error => {
            this.handleExportError(error, options);
          }
        );
      }
    );
  }

  exportConversionReportDataToCSV() {
    this.exportConversionReportData();
  }

  onDownloadAll() {
    localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
    forkJoin([
      this.localizationService.localizeWithParameters(exportFileLocalizationNames.downloadAllSubtitle, {
        number: this.campaignCount
      }),
    ]).subscribe(([modalSubtitle]) => {
      const dialogConfig = {
        data: {
          isDownloadAll: true,
          modalSubtitle,
          email: this.email,
        },
        width: '490px',
        maxWidth: '90vw',
        disableClose: false,
        panelClass: 'download-confirmation-dialog'
      };
      const dialogRef = this.dialog.open(DownloadConfirmationModalComponent, dialogConfig);

      dialogRef.componentInstance.confirmed.subscribe(() => {
        this.downloadAllReport.emit();
        dialogRef.close();
      });

      dialogRef.componentInstance.cancelled.subscribe(() => {
        dialogRef.close();
      });
    });
  }

  loadZoneId() {
    this.countryService.getZoneId().subscribe({
      next: (zoneId: string) => {
        this.zoneId = zoneId;
      },
      error: () => {
        this.isFailed = true;
      }
    });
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
    if (!this.currentPageData) { return 0; }
    return this.currentPageData.filter(campaign => campaign.completed).length;
  }



  getTotalConversions(): number {
    if (!this.currentPageData) { return 0; }
    return this.currentPageData
      .filter(campaign => campaign.completed)
      .reduce((total, campaign) => total + (campaign.conversionCount || 0), 0);
  }

  getTotalReward(): number {
    if (!this.currentPageData) { return 0; }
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
   * Generate a CSV file for a single campaign via API call
   * @param campaign The campaign to export
   * @param event The click event
   */
  downloadSingleCampaign(campaign: CampaignSummary, event: Event): void {
    event.stopPropagation();
    this.exportSingleCampaignToCSV(campaign);
  }

  /**
   * Export a single campaign to CSV via API call
   * @param campaign The campaign data to export
   */
  exportSingleCampaignToCSV(campaign: CampaignSummary): void {
    if (!campaign || !campaign.campaignId) {
      return;
    }
    this.downloadingCampaignIds.add(campaign.campaignId);
    this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, {
      [periodExportLocalizationNames.periodFrom]: this.conditions.fromDate,
      [periodExportLocalizationNames.periodTo]: this.conditions.toDate,
    }).subscribe({
      next: () => {
        this.exportConversionReportData([campaign.campaignId], {
          suppressGlobalLoading: true,
          onFinally: () => {
            this.downloadingCampaignIds.delete(campaign.campaignId)
            this.alertService.showSuccess('', this.localizationService.localize('REPORT_DOWNLOADED'));
          }
        });
      },
      error: () => {
        this.downloadingCampaignIds.delete(campaign.campaignId);
        this.alertService.showError('', this.localizationService.localize('REPORT_DOWNLOAD_FAILED'));
      }
    });
  }

  isCampaignDownloading(campaignId: number): boolean {
    return this.downloadingCampaignIds.has(campaignId);
  }



  /**
   * Handle download option selection from the menu
   * @param option The selected download option
   */
  onDownloadOptionSelected(option: DownloadOption): void {
    switch (option.id) {
      case 'selected':
        this.exportConversionReportDataToCSV();
        break;
      case 'all':
        this.onDownloadAll();
        break;
      default:
        console.warn('Unknown download option:', option.id);
    }
  }

  onDownloadButtonClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    if (!this.tryToggleDownloadMenu()) {
      this.timeoutId = setTimeout(() => {
        if (!this.tryToggleDownloadMenu()) {
          console.error('Download menu or button component is not available', {
            downloadMenu: !!this.downloadMenu,
            downloadButton: !!this.downloadButton,
            hasToggleMethod: this.downloadMenu && typeof this.downloadMenu.toggle === 'function'
          });
        }
      }, 100);
    }
  }

  private tryToggleDownloadMenu(): boolean {
    if (this.downloadMenu && this.downloadButton && typeof this.downloadMenu.toggle === 'function') {
      if (!this.downloadMenu.triggerElement) {
        this.downloadMenu.triggerElement = this.downloadButton.nativeElement;
      }

      try {
        this.downloadMenu.toggle();
        return true;
      } catch (error) {
        console.error('Error toggling download menu:', error);
        return false;
      }
    }
    return false;
  }

  private requestAsyncExport(): void {
    this.loadSelectedFieldsFromStorage();

    this.reportService.requestConversionReportForAsyncExport(
      this.siteService.getCurrentSiteId(),
      this.conditions,
      this.zoneId,
      localStorage.getItem(localStorageName.locale)
    ).subscribe(
      success => {
        delete this.conditions.selectedFields;

        this.store.dispatch(updateIsLoadedReport({ isLoadedReport: false }));
        this.store.dispatch(updateIsLoadingLargeReport({ isLoadingLargeReport: false }));
        this.alertService.showInfo(
          this.localizationService.localize('ASYNC_EXPORT_SUCCESS_TITLE'),
          this.localizationService.localize('ASYNC_EXPORT_SUCCESS_MESSAGE')
        );
      },
      error => {
        delete this.conditions.selectedFields;

        this.alertService.showError('', this.localizationService.localize('ASYNC_EXPORT_FAILED'));
      }
    );
  }



  /**
   * Handle export error with enhanced RxJS operators for better error handling
   * @param error The error object
   * @param options Export options
   */
  private handleExportError(error: any, options?: { suppressGlobalLoading?: boolean, onFinally?: () => void }): void {
    this.reportService.handleExportErrorDetectionObservable(error).pipe(
      tap(isConversionLimitError => {
        if (isConversionLimitError) {
          this.showConversionLimitModal();
        } else {
          delete this.conditions.selectedFields;
          this.handleGenericError(options);
        }
      })
    ).subscribe();
  }

  /**
   * Handle generic error (non-conversion limit errors)
   * @param options Export options
   */
  private handleGenericError(options?: { suppressGlobalLoading?: boolean, onFinally?: () => void }): void {
    this.isFailed = true;
    if (!options?.suppressGlobalLoading) {
      this.alertService.showError('', this.localizationService.localize('REPORT_DOWNLOAD_FAILED'));
    }
    if (!options?.suppressGlobalLoading) {
      this.showLoadingBtn = false;
    }
    options?.onFinally && options.onFinally();
  }

  private showConversionLimitModal(): void {

    this.downloadingCampaignIds.clear();

    const selectedCount = this.getSelectedCount();

    forkJoin([
      this.localizationService.localizeWithParameters(
        'CONVERSION_COUNT_LIMIT_TITLE_WITH_COUNT',
        { count: selectedCount || 1 }
      ),
      this.localizationService.localizeWithParameters('CONVERSION_COUNT_LIMIT_SUBTITLE', {})
    ]).subscribe(([modalTitle, modalSubtitle]) => {
      const dialogConfig = {
        data: {
          modalTitle,
          modalSubtitle,
          email: this.email,
        },
        width: '490px',
        maxWidth: '90vw',
        disableClose: false,
        panelClass: 'download-confirmation-dialog'
      };
      const dialogRef = this.dialog.open(DownloadConfirmationModalComponent, dialogConfig);

      dialogRef.componentInstance.confirmed.subscribe(() => {
        this.requestAsyncExport();
        dialogRef.close();
      });

      dialogRef.componentInstance.cancelled.subscribe(() => {
        dialogRef.close();
      });

      this.showLoadingBtn = false;
    });
  }

  private loadSelectedFieldsFromStorage(): void {
    try {
      const storedFields = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
      if (storedFields && storedFields.trim() !== '') {
        const fieldNames = JSON.parse(storedFields);
        if (Array.isArray(fieldNames) && fieldNames.length > 0) {
          this.conditions.selectedFields = [...fieldNames];
        }
      }
    } catch (error) {
      console.warn('Failed to load selectedFields from sessionStorage:', error);
    }
  }
}
