import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ConversionProduct,
  ConversionReport,
  ConversionReportConditions,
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
  campaignId: number;
  isLoading: boolean;
  isFailed: boolean;
  zoneId: string;
  conditions: ConversionReportConditions = new ConversionReportConditions();
  currentPage: number;
  customerType: string;
  campaignSummaryPage: number;
  campaignSummaryPageSize: number;

  constructor(private route: ActivatedRoute,
    private reportService: ReportService,
    private siteService: SiteService,
    private dialog: MatDialog,
    private router: Router) {
    super();
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.campaignId = params.campaignId;
    });
    this.route.queryParams.subscribe(params => {
      this.conditions.fromDate = params['fromDate'];
      this.conditions.toDate = params['toDate'];
      this.conditions.selectedConversionStatus = params['status'];
      this.conditions.selectedCampaignIds = params['campaignIds'];
      this.conditions.selectedPeriodBase = params['periodBase'];
      this.conditions.selectedCampaignNames = params['campaignNames'];
      this.conditions.invoiceNumber = params['invoiceNumber'];
      this.campaignSummaryPage = params['page'];
      this.campaignSummaryPageSize = params['limit'];
      this.customerType = params['customerType'];
      this.setPage(1);
    });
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

  back() {
    this.router.navigate(['dashboard/sites/reports/conversion/campaign-summary'], {
      queryParams: {
        status: this.conditions.selectedConversionStatus,
        fromDate: this.conditions.fromDate,
        toDate: this.conditions.toDate,
        campaignIds: this.conditions.selectedCampaignIds,
        campaignNames: this.conditions.selectedCampaignNames,
        periodBase: this.conditions.selectedPeriodBase,
        page: this.campaignSummaryPage,
        limit: this.campaignSummaryPageSize
      }, replaceUrl: true
    });
  }
}
