import {AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {
    CampaignDetails,
    ConversionProduct,
    ConversionReport,
    ConversionReportConditions,
    CountryService,
    ReportService,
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

  filterTabs: FilterTab[] = [
    { name: 'Browser', key: 'browser', selected: false },
    { name: 'City', key: 'city', selected: false },
    { name: 'Click User Agent', key: 'clickUserAgent', selected: false },
    { name: 'Clicked Affiliation Link', key: 'clickedAffiliationLink', selected: false },
    { name: 'Confirmation Time', key: 'confirmationTime', selected: false },
    { name: 'Country', key: 'country', selected: false },
    { name: 'Custom Sub ID', key: 'customSubId', selected: false },
    { name: 'Device Brand', key: 'deviceBrand', selected: false },
    { name: 'Device Type', key: 'deviceType', selected: false },
    { name: 'IP Address', key: 'ipAddress', selected: false },
    { name: 'OTP Sub ID', key: 'otpSubId', selected: false },
    { name: 'Referral Domain', key: 'referralDomain', selected: false },
    { name: 'Referral URL', key: 'referralUrl', selected: false },
    { name: 'Target Sub ID', key: 'targetSubId', selected: false },
    { name: 'User Agent', key: 'userAgent', selected: false },
    { name: 'UTM Sub ID', key: 'utmSubId', selected: false }
  ];

  constructor(
    private countryService: CountryService,
    private reportService: ReportService,
    private siteService: SiteService,
    private dialog: MatDialog,
    private accessibilityService: AccessibilityService) {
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
  }

  onSaveFilters(selectedFilters: FilterTab[]): void {
    const selected = this.filterTabs.filter(tab => tab.selected);
  }

  getColumnValue(report: ConversionReport, key: string): string | number {
    if (!report) return '';

    const aliasMap: { [k: string]: keyof ConversionReport } = {
      browser: 'browser',
      city: 'city',
      // Both 'clickUserAgent' and 'userAgent' map to the same property for compatibility with different naming conventions.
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
}
