import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DropdownPosition } from '@ng-select/ng-select';
import { combineLatest, first, Subscription } from 'rxjs';
import { ConversionReportConditions, CAMPAIGN_CONVERSION_FILTER_TAB_GROUPS, sessionStorageName, CountryService, ReportService, SiteService, AccessibilityService, FilterPreferencesService, CampaignDetails, ConversionProduct, SaveFilterModalData, SaveFilterModalComponent, ConversionReportDetail, ARRAY_FIELD_KEYS } from '../../../../../shared';
import { ReportType } from '../../../../../shared/constants/reports/common-report';
import { BasePaginationComponent } from '../../../../../shared/components/base-pagination.component';
import { FilterTabsComponent, FilterTab, GroupFilterTab } from '../../../../../shared/components/filter-tabs/filter-tabs.component';
import { ConversionDetailsComponent } from '../conversion-details/conversion-details.component';

@Component({
  selector: 'app-campaign-conversion',
  templateUrl: './campaign-conversion.component.html',
  styleUrls: ['./campaign-conversion.component.scss']
})
export class CampaignConversionComponent extends BasePaginationComponent<ConversionReportDetail> implements OnInit, AfterViewInit, OnDestroy {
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

  groupFilterTabs: GroupFilterTab[] = CAMPAIGN_CONVERSION_FILTER_TAB_GROUPS;
  sessionStorageName = sessionStorageName;
  isSavingFilters = false;
  isClearingFilters = false;
  hasUnsavedChanges = false;

  private serverFieldNames: string[] = [];
  private subscriptions = new Subscription();

  dynamicColumns: { name: string; key: string; sourceField: string }[] = [];
  shouldShowSaveFilter$ = this.filterPreferencesService.shouldShowSaveFilter$;

  constructor(
    private countryService: CountryService,
    private reportService: ReportService,
    private siteService: SiteService,
    private dialog: MatDialog,
    private accessibilityService: AccessibilityService,
    private filterPreferencesService: FilterPreferencesService,
    private cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.loadZoneId();
    this.setPage(1);
    this.reportService.campaignDetail$.pipe(first()).subscribe((campaignDetails: CampaignDetails) => {
      if (campaignDetails) {
        this.campaignName = campaignDetails.campaignName;
      }
    });
  }

  ngAfterViewInit() {
    this.loadFilterPreferencesFromSession();
    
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
    let confirmationTime = conversionReport.confirmationTime ? new Date(conversionReport.confirmationTime) : null;
    this.reportService.getConversionProducts(conversionReport.verificationId,
      conversionReport.status, campaignId, confirmationTime,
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
        error: () => {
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
    return this.groupFilterTabs.reduce((count, group) => {
      if (group.items.length === 0) {
        return count + (group.selected ? 1 : 0);
      }
      return count + group.items.filter(item => item.selected).length;
    }, 0);
  }

  get selectedFilterTabs(): FilterTab[] {
    const selected: FilterTab[] = [];
    this.groupFilterTabs.forEach(group => {
      if (group.items.length === 0) {
        if (group.selected) {
          selected.push({ name: group.groupName, key: group.groupKey, selected: true });
        }
      } else {
        selected.push(...group.items.filter(item => item.selected));
      }
    });
    return selected;
  }

  onFilterTabClick(_filterTab: FilterTab): void {

    if (this.filterPreferencesService.isArrayField(_filterTab.key)) {
      setTimeout(() => {
        this.generateDynamicColumns();
      }, 0);
    }

    this.updateSaveButtonVisibility();
  }

  onClearFilters(): void {
    this.groupFilterTabs.forEach(group => {
      if (group.items.length === 0) {
        group.selected = false;
      } else {
        group.items.forEach(item => {
          item.selected = false;
        });
      }
    });


    this.dynamicColumns = [];

    this.filterPreferencesService.clearFiltersButtonClicked();

    this.updateSaveButtonVisibility();
  }

  onSaveFilters(_selectedFilters: FilterTab[]): void {
    const selectedFilterTabs = this.selectedFilterTabs;

    const modalData: SaveFilterModalData = {
      selectedFilters: selectedFilterTabs,
      onSave: async () => {
        const fieldNames = selectedFilterTabs.map(tab => tab.key);

        this.filterPreferencesService.saveCampaignConversionFilters(fieldNames);
        this.filterPreferencesService.setShouldShowSaveFilter(false);

        if (fieldNames.length === 0) {
          this.filterPreferencesService.deleteFilterPreferences(ReportType.CONVERSION_REPORT);
        } else {
          this.filterPreferencesService.updateFilterPreferences(ReportType.CONVERSION_REPORT, fieldNames);
        }

        this.serverFieldNames = [...fieldNames];
        this.hasUnsavedChanges = false;
        this.cdr.markForCheck();
      }
    };

    const dialogConfig = {
      data: modalData,
      width: '450px',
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



  updateFilterTabsDisabledState(): void {
    this.groupFilterTabs.forEach(group => {
      if (group.items.length === 0) {
        const hasData = this.data && this.data.length > 0;
        group.disabled = !hasData;
      } else {
        group.items.forEach(item => {
          item.disabled = !this.hasDataForField(item.key);
        });
      }
    });
  }

  /**
   * Check if any record in current page has a non-empty value for the given field
   * Uses Array.some() for optimal performance - stops at first match
   * @param fieldKey The field key to check
   * @returns true if at least one record has a value for this field
   */
  private hasDataForField(fieldKey: string): boolean {
    if (!this.data || this.data.length === 0) {
      return false;
    }

    return this.data.some(record => {
      if (ARRAY_FIELD_KEYS.includes(fieldKey)) {
        const arrayField = record[fieldKey as keyof ConversionReportDetail];
        if (Array.isArray(arrayField) && arrayField.length > 0) {
          return true;
        }
        return false;
      }

      const value = record[fieldKey as keyof ConversionReportDetail];
      return value !== null && value !== undefined && value !== '';
    });
  }

  private loadFilterPreferencesFromSession(): void {
    const sessionFieldNames = this.filterPreferencesService.loadCampaignConversionFilters();
    this.restoreSelectionFromFieldNames(sessionFieldNames);

    this.filterPreferencesService.loadFilterPreferences(ReportType.CONVERSION_REPORT);

    this.loadFilterPreferences();

  }

  private updateSaveButtonVisibility(): void {
    const sessionFieldNames = this.filterPreferencesService.loadCampaignConversionFilters().sort();
    const serverFieldNames = [...this.serverFieldNames].sort();
    this.hasUnsavedChanges = JSON.stringify(sessionFieldNames) !== JSON.stringify(serverFieldNames);
    this.cdr.markForCheck();
  }

  private loadFilterPreferences(): void {
    this.subscriptions.add(
      this.filterPreferencesService.filterPreferences$.subscribe(fieldNames => {
        const validFieldNames = Array.isArray(fieldNames) ? fieldNames : [];
        const hasSessionData = this.filterPreferencesService.hasCampaignConversionData();        
        this.serverFieldNames = [...validFieldNames];

        setTimeout(() => {
          if (!hasSessionData) {
          this.restoreSelectionFromFieldNames(validFieldNames);
          this.hasUnsavedChanges = false;
          this.cdr.markForCheck();
        }}, 100);

        this.updateSaveButtonVisibility();
      })
    );

    this.subscriptions.add(
      combineLatest([
        this.filterPreferencesService.isUpdating$,
        this.filterPreferencesService.isDeleting$
      ]).subscribe(([isUpdating, isDeleting]) => {
        this.isSavingFilters = isUpdating || isDeleting;
        this.cdr.markForCheck();
      })
    );

    this.subscriptions.add(
      this.filterPreferencesService.isClearing$.subscribe(isClearing => {
        this.isClearingFilters = isClearing;
      })
    );
  }

  private restoreSelectionFromFieldNames(fieldNames: string[]): void {
    const validFieldNames = Array.isArray(fieldNames) ? fieldNames : [];

    this.groupFilterTabs.forEach(group => {
      if (group.items.length === 0) {
        group.selected = validFieldNames.includes(group.groupKey);
      } else {
        group.items.forEach(item => {
          item.selected = validFieldNames.includes(item.key);
        });
      }
    });


    const hasArrayFields = validFieldNames.some(fieldName => this.filterPreferencesService.isArrayField(fieldName));
    if (hasArrayFields && this.data && this.data.length > 0) {
      this.generateDynamicColumns();
    }
  }

  isArrayField(key: string): boolean {
    return this.filterPreferencesService.isArrayField(key);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
