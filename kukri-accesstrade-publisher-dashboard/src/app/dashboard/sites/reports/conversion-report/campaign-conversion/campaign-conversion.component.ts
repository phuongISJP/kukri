import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import {
  ConversionProduct,
  ConversionReport,
  ConversionReportConditions,
  CountryService,
  ReportService,
  SiteService
} from 'src/app/shared';
import { BasePaginationComponent } from 'src/app/shared/components/base-pagination.component';
import { ConversionDetailsComponent } from '../conversion-details/conversion-details.component';
import { MatDialog } from '@angular/material';

@Component({
  selector: 'app-campaign-conversion',
  templateUrl: './campaign-conversion.component.html',
  styleUrls: ['./campaign-conversion.component.scss']
})
export class CampaignConversionComponent extends BasePaginationComponent<ConversionReport> implements OnInit {
  @Input() campaignId: number;
  isLoading: boolean;
  isFailed: boolean;
  zoneId: string;
  @Input() conditions: ConversionReportConditions = new ConversionReportConditions();
  currentPage: number;
  @Input() customerType: string;

  @Output() backPage = new EventEmitter();
  campaignSummaryPage: number;
  campaignSummaryPageSize: number;
   @ViewChild('tableReport', {static:false}) tableReport : ElementRef

  constructor(
    private countryService: CountryService,
    private reportService: ReportService,
    private siteService: SiteService,
    private dialog: MatDialog) {
    super();
  }

  ngOnInit() {
    this.loadZoneId();
    this.setPage(1);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if(this.tableReport){
        const elementPosition =  this.tableReport.nativeElement.getBoundingClientRect().top;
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
    this.reportService.getConversionReportDetails(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId, this.campaignId,
      this.customerType).subscribe((conversionReportDetails: ConversionReport[]) => {
        this.data = conversionReportDetails;
        this.allItemsCount = this.data.length;
        this.isLoading = false;
        this.setPagination();
      }, error => {
        this.isFailed = true;
        this.isLoading = false;
      });
  }

  showConversionDetails(campaignName: string, conversionReport: ConversionReport) {
    this.reportService.getConversionProducts(conversionReport.verificationId, conversionReport.status, conversionReport.confirmationTime, this.zoneId)
      .subscribe((conversionProducts: ConversionProduct[]) => {
        this.dialog.open(ConversionDetailsComponent, {
          data: {
            campaignName: campaignName,
            transactionId: conversionReport.verificationId,
            conversionProducts: conversionProducts
          }
        });
      })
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

  back() {
    this.backPage.emit(false);
  }
}
