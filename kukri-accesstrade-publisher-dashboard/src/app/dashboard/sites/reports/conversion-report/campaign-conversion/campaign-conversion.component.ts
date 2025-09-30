import {AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {
    CAMPAIGN_CONVERSION_FILTER_TABS,
  CampaignDetails,
  ConversionProduct,
  ConversionReport,
  ConversionReportConditions,
  CountryService,
  ReportService,
  sessionStorageName,
    SiteService
} from 'src/app/shared';
import { BasePaginationComponent } from 'src/app/shared/components/base-pagination.component';
import { ConversionDetailsComponent } from '../conversion-details/conversion-details.component';
import { first } from "rxjs/operators";
import { DropdownPosition } from "@ng-select/ng-select";
import { MatDialog } from "@angular/material/dialog";
import { AccessibilityService } from '../../../../../shared/services/common/accessibility.service';
import { FilterTab } from 'src/app/shared/components/filter-tabs/filter-tabs.component';

@Component({
  selector: 'app-campaign-conversion',
  templateUrl: './campaign-conversion.component.html',
  styleUrls: ['./campaign-conversion.component.scss']
})
export class CampaignConversionComponent extends BasePaginationComponent<ConversionReport> implements OnInit, AfterViewInit {
  @ViewChild('tableReport') tableReport: ElementRef
  @Input() conditions: ConversionReportConditions = new ConversionReportConditions();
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

  constructor(
    private countryService: CountryService,
    private reportService: ReportService,
    private siteService: SiteService,
    private dialog: MatDialog,
    private accessibilityService: AccessibilityService) {
    super();
  }

  ngOnInit() {
    this.loadSelectedTabsFromSessionStorage();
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
    ).subscribe(conversionReportDetails => {
      this.data = conversionReportDetails.content;
      this.allItemsCount = conversionReportDetails.totalItems;
      this.isLoading = false;
      this.setPagination();
    }, error => {
      this.isFailed = true;
      this.isLoading = false;
    });
  }

  showConversionDetails(campaignName: string, conversionReport: ConversionReport,
    campaignId: number) {
    this.isLoadingPopup = true;
    this.reportService.getConversionProducts(conversionReport.verificationId,
      conversionReport.status, campaignId, conversionReport.confirmationTime,
      conversionReport.conversionTime, this.zoneId)
      .subscribe((conversionProducts: ConversionProduct[]) => {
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
      }, error => {
        this.isLoadingPopup = false;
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
    this.countryService.getZoneId().subscribe(
      (zoneId: string) => {
        this.zoneId = zoneId;
      },
      error => {
        this.isFailed = true;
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

  onFilterTabClick(filterTab: FilterTab): void {
    // Selection state is toggled inside the child component, so here we can trigger change-related logic if needed.
    // For now, nothing else is required because the table binds to selectedFilterTabs getter.
  }

  onClearFilters(): void {
    this.filterTabs.forEach(tab => {
      tab.selected = false;
    });
    sessionStorage.removeItem(sessionStorageName.campaignConversionFilterTabsKey);
  }

  onSaveFilters(selectedFilters: FilterTab[]): void {
    const selected = this.filterTabs.filter(tab => tab.selected);
    this.saveSelectedTabsToSessionStorage();
  }

  getColumnValue(report: ConversionReport, key: string): string | number {
    if (!report) return '';

    const aliasMap: { [k: string]: keyof ConversionReport } = {
      browser: 'browser',
      city: 'city',
      clickUserAgent: 'userAgent',
      confirmationTime: 'confirmationTime',
      country: 'country',
      customSubId: 'opt1',
      deviceBrand: 'deviceBrand',
      deviceType: 'deviceType',
      ipAddress: 'ipAddress',
      otpSubId: 'opt2',
      referralDomain: 'referralDomain',
      referralUrl: 'referralUrl',
      targetSubId: 'opt3',
      userAgent: 'userAgent',
      utmSubId: 'utmSource'
    };

    const directKey = aliasMap[key] || (key as keyof ConversionReport);
    const directValue = report[directKey];
    if (typeof directValue === 'string' || typeof directValue === 'number') {
      return directValue;
    }

    if (report.parameters && Array.isArray(report.parameters)) {
      const param = report.parameters.find(p => p.name === key);
      if (param && (typeof param.value === 'string' || typeof param.value === 'number')) {
        return param.value;
      }
    }
    return '';
  }

  /**
   * Save selected filter tabs to sessionStorage
   */
  private saveSelectedTabsToSessionStorage(): void {
    try {
      const selectedTabs = this.filterTabs
        .filter(tab => tab.selected)
        .map(tab => ({ name: tab.name, key: tab.key, selected: tab.selected }));

      sessionStorage.setItem(sessionStorageName.campaignConversionFilterTabsKey, JSON.stringify(selectedTabs));
    } catch (error) {
      console.warn('Failed to save filter tabs to sessionStorage:', error);
    }
  }

  /**
   * Load selected filter tabs from sessionStorage and restore selection state
   */
  private loadSelectedTabsFromSessionStorage(): void {
    try {
      const savedTabs = sessionStorage.getItem(sessionStorageName.campaignConversionFilterTabsKey);
      if (savedTabs && savedTabs.trim() !== '') {
        const selectedTabs: FilterTab[] = JSON.parse(savedTabs);

        // Validate that selectedTabs is an array
        if (Array.isArray(selectedTabs)) {
          // Restore selection state for matching tabs
          this.filterTabs.forEach(tab => {
            const savedTab = selectedTabs.find(saved =>
              saved &&
              typeof saved === 'object' &&
              saved.key === tab.key &&
              typeof saved.selected === 'boolean'
            );
            if (savedTab) {
              tab.selected = savedTab.selected;
            }
          });
        }
      }
    } catch (error) {
      console.warn('Failed to load filter tabs from sessionStorage:', error);
      sessionStorage.removeItem(sessionStorageName.campaignConversionFilterTabsKey);
    }
  }
}
