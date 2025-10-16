import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DropdownPosition } from '@ng-select/ng-select';
import { first } from 'rxjs';
import { ConversionReportConditions, CAMPAIGN_CONVERSION_FILTER_TABS, sessionStorageName, CountryService, ReportService, SiteService, AccessibilityService, FilterPreferencesService, CampaignDetails, ConversionProduct, SaveFilterModalData, SaveFilterModalComponent, ConversionReportDetail, ARRAY_FIELD_KEYS } from '../../../../../shared';
import { ReportType } from '../../../../../shared/constants/reports/common-report';
import { BasePaginationComponent } from '../../../../../shared/components/base-pagination.component';
import { FilterTabsComponent, FilterTab } from '../../../../../shared/components/filter-tabs/filter-tabs.component';
import { ConversionDetailsComponent } from '../conversion-details/conversion-details.component';

@Component({
  selector: 'app-campaign-conversion',
  templateUrl: './campaign-conversion.component.html',
  styleUrls: ['./campaign-conversion.component.scss']
})
export class CampaignConversionComponent extends BasePaginationComponent<ConversionReportDetail> implements OnInit, AfterViewInit {
  @ViewChild('tableReport') tableReport: ElementRef
  @ViewChild('filterTabsComponent') filterTabsComponent: FilterTabsComponent
  @Input() conditions: ConversionReportConditions = {
    fromDate: '',
    toDate: '',
    siteId: 0,
    page: 0,
    limit: 10
  };
  @Output() backPage = new EventEmitter();
  @Input() customerType: string;
  @Input() campaignId: number;
  isLoading: boolean;
  isLoadingPopup: boolean;
  isFailed: boolean;
  zoneId: string;
  currentPage: number;
  campaignName: string;
  dropdownPosition: DropdownPosition = 'top';

  filterTabs: FilterTab[] = CAMPAIGN_CONVERSION_FILTER_TABS
  sessionStorageName = sessionStorageName;
  isSavingFilters = false;
  isClearingFilters = false;
  private savedFieldNames: string[] = [];

  dynamicColumns: { name: string; key: string; sourceField: string }[] = [];

  get hasUnsavedChanges(): boolean {
    const currentFieldNames = this.filterTabs
      .filter(tab => tab.selected)
      .map(tab => tab.key)
      .sort();
    const savedFieldNames = [...this.savedFieldNames].sort();
    return JSON.stringify(currentFieldNames) !== JSON.stringify(savedFieldNames);
  }

  constructor(
    private countryService: CountryService,
    private reportService: ReportService,
    private siteService: SiteService,
    private dialog: MatDialog,
    private accessibilityService: AccessibilityService,
    private filterPreferencesService: FilterPreferencesService) {
    super();
  }

  ngOnInit() {
    this.loadFilterPreferences();
    this.loadZoneId();
    this.setPage(1);
    this.reportService.campaignDetail$.pipe(first()).subscribe((campaignDetails: CampaignDetails) => {
      if (campaignDetails) {
        this.campaignName = campaignDetails.campaignName;
      }
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (this.tableReport) {
        const elementPosition = this.tableReport.nativeElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + 200;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 1000);
  }

  setCurrentPageData() {
    this.isLoading = true;
    this.conditions.page = this.currentPage;
    this.conditions.limit = this.selectedPageSize;
    this.reportService.getConversionReportDetails(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId, this.campaignId
    ).subscribe({
      next: (conversionReportDetails) => {
        this.data = conversionReportDetails.content;
        this.allItemsCount = conversionReportDetails.totalItems;
        this.updateFilterTabsDisabledState();
        this.generateDynamicColumns();
        this.isLoading = false;
        this.setPagination();
      },
      error: () => {
        this.isFailed = true;
        this.isLoading = false;
      }
    });
  }

  showConversionDetails(campaignName: string, conversionReport: ConversionReportDetail,
    campaignId: number) {
    this.isLoadingPopup = true;
    this.reportService.getConversionProducts(conversionReport.verificationId,
      conversionReport.status, campaignId, new Date(conversionReport.confirmationTime),
      new Date(conversionReport.conversionTime), this.zoneId)
      .subscribe({
        next: (conversionProducts: ConversionProduct[]) => {
          const dialogConfig = {
            data: {
              campaignName,
              transactionId: conversionReport.verificationId,
              conversionProducts,
                conversionReport
            },
            width: '1200px',
            disableClose: false,
            panelClass: 'flexible-screen-dialog'
          };

          const accessibleConfig = this.accessibilityService.configureAccessibleDialog(dialogConfig);
          this.dialog.open(ConversionDetailsComponent, accessibleConfig);
          this.isLoadingPopup = false;
        },
        error: (error) => {
          this.isLoadingPopup = false;
        }
      });
  }

  pageChanged($event: number) {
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

  back() {
    this.backPage.emit(false);
  }

  get selectedFiltersCount(): number {
    return this.filterTabs.filter(tab => tab.selected).length;
  }

  get selectedFilterTabs(): FilterTab[] {
    return this.filterTabs.filter(tab => tab.selected);
  }

  onFilterTabClick(_filterTab: FilterTab): void {

    if (this.filterPreferencesService.isArrayField(_filterTab.key)) {
      setTimeout(() => {
        this.generateDynamicColumns();
      }, 0);
    }
  }

  onClearFilters(): void {
    this.filterPreferencesService.clearFilterPreferences();
    this.saveFieldNamesToSessionStorage([]);

    this.filterTabs.forEach(tab => {
      tab.selected = false;
    });

    if (this.filterTabsComponent) {
      this.filterTabsComponent.restoreSelectionFromFieldNames([]);
    }

    this.savedFieldNames = [];

    this.dynamicColumns = [];
  }

  onSaveFilters(_selectedFilters: FilterTab[]): void {
    const selectedFilterTabs = this.filterTabs.filter(tab => tab.selected);

    const modalData: SaveFilterModalData = {
      selectedFilters: selectedFilterTabs,
      onSave: async () => {
        const fieldNames = selectedFilterTabs.map(tab => tab.key);

        this.filterPreferencesService.saveCampaignConversionFilters(fieldNames);
        this.saveFieldNamesToSessionStorage(fieldNames);

        if (fieldNames.length === 0) {
          this.filterPreferencesService.deleteFilterPreferences();
        } else {
          this.filterPreferencesService.updateFilterPreferences(ReportType.CONVERSION_REPORT, fieldNames);
        }

        this.savedFieldNames = [...fieldNames];
      }
    };

    const dialogConfig = {
      data: modalData,
      width: '690px',
      disableClose: false,
      panelClass: 'save-filter-modal-dialog'
    };

    const accessibleConfig = this.accessibilityService.configureAccessibleDialog(dialogConfig);
    const dialogRef = this.dialog.open(SaveFilterModalComponent, accessibleConfig);

    dialogRef.afterClosed().subscribe(() => { });
  }

  getColumnValue(report: ConversionReportDetail, key: string): string | number {
    if (!report) return '';

    const directValue = report[key as keyof ConversionReportDetail];
    if (typeof directValue === 'string' || typeof directValue === 'number') {
      return directValue;
    }

    const parameterArrays = ARRAY_FIELD_KEYS.map(fieldKey =>
      report[fieldKey as keyof ConversionReportDetail]
    );
    for (const paramArray of parameterArrays) {
      if (Array.isArray(paramArray)) {
        const param = paramArray.find(p => p.name === key);
        if (param && (typeof param.value === 'string' || typeof param.value === 'number')) {
          return param.value;
        }
      }
    }
    return '';
  }

  /**
   * Generate dynamic columns based on array fields in the data
   */
  generateDynamicColumns(): void {
    this.dynamicColumns = [];

    if (!this.data || this.data.length === 0) {
      return;
    }

    const selectedArrayFields = this.selectedFilterTabs
      .filter(tab => this.filterPreferencesService.isArrayField(tab.key));

    if (selectedArrayFields.length === 0) {
      return;
    }

    const combinedReport: Partial<ConversionReportDetail> = {};

    ARRAY_FIELD_KEYS.forEach(fieldKey => {
      if (selectedArrayFields.some(tab => tab.key === fieldKey)) {
        const key = fieldKey as keyof ConversionReportDetail;
        const allParams: any[] = [];
        this.data.forEach(report => {
          const fieldValue = report[key];
          if (Array.isArray(fieldValue)) {
            allParams.push(...fieldValue);
          }
        });
        (combinedReport as any)[key] = allParams;
      }
    });

    this.dynamicColumns = this.filterPreferencesService.generateDynamicColumns(
      combinedReport as ConversionReportDetail,
      selectedArrayFields
    );
  }



  /**
   * Update filter tabs disabled state based on data availability
   */
  updateFilterTabsDisabledState(): void {
    this.filterTabs = this.filterPreferencesService.updateFilterTabsDisabledState(
      this.filterTabs,
      this.data
    );
  }

  /**
   * Save field names to sessionStorage
   */
  private saveFieldNamesToSessionStorage(fieldNames: string[]): void {
    try {
      sessionStorage.setItem(this.sessionStorageName.campaignConversionFilterTabsKey, JSON.stringify(fieldNames));
    } catch (error) {
      console.warn('Failed to save field names to sessionStorage:', error);
    }
  }

  /**
   * Load field names from sessionStorage
   */
  private loadFieldNamesFromSessionStorage(): string[] {
    try {
      const data = sessionStorage.getItem(this.sessionStorageName.campaignConversionFilterTabsKey);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.every(item => typeof item === 'string')) {
          return parsed;
        }
      }
      return [];
    } catch (error) {
      console.warn('Failed to load field names from sessionStorage:', error);
      sessionStorage.removeItem(this.sessionStorageName.campaignConversionFilterTabsKey);
      return [];
    }
  }

  /**
   * Check if sessionStorage has data
   */
  private hasSessionStorageData(): boolean {
    try {
      const data = sessionStorage.getItem(this.sessionStorageName.campaignConversionFilterTabsKey);
      if (!data || !data.trim()) {
        return false;
      }
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) && parsed.length > 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Load filter preferences from sessionStorage first, then API
   */
  private loadFilterPreferences(): void {
    const sessionFieldNames = this.loadFieldNamesFromSessionStorage();
    this.restoreSelectionFromFieldNames(sessionFieldNames);

    const hasSessionData = this.hasSessionStorageData();

    if (hasSessionData) {
      this.savedFieldNames = [...sessionFieldNames];
    } else {
      this.filterPreferencesService.initializeFilterPreferences(ReportType.CONVERSION_REPORT);
    }

    this.filterPreferencesService.filterPreferences$.subscribe(fieldNames => {
      if (!hasSessionData) {
        const validFieldNames = Array.isArray(fieldNames) ? fieldNames : [];
        this.restoreSelectionFromFieldNames(validFieldNames);
        this.savedFieldNames = [...validFieldNames];
      }
    });

    this.filterPreferencesService.isUpdating$.subscribe(isUpdating => {
      this.isSavingFilters = isUpdating;
    });

    this.filterPreferencesService.isDeleting$.subscribe(isDeleting => {
      this.isSavingFilters = this.isSavingFilters || isDeleting;
    });

    this.filterPreferencesService.isClearing$.subscribe(isClearing => {
      this.isClearingFilters = isClearing;
    });
  }

  /**
   * Restore selection state from field names
   */
  private restoreSelectionFromFieldNames(fieldNames: string[]): void {
    const validFieldNames = Array.isArray(fieldNames) ? fieldNames : [];

    this.filterTabs.forEach(tab => {
      tab.selected = validFieldNames.includes(tab.key);
    });

    if (this.filterTabsComponent) {
      this.filterTabsComponent.restoreSelectionFromFieldNames(validFieldNames);
    }

    const hasArrayFields = validFieldNames.some(fieldName => this.filterPreferencesService.isArrayField(fieldName));
    if (hasArrayFields && this.data && this.data.length > 0) {
      this.generateDynamicColumns();
    }
  }

  /**
   * Check if a field key represents an array field
   */
  isArrayField(key: string): boolean {
    return this.filterPreferencesService.isArrayField(key);
  }
}
