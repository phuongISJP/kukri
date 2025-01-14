import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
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
import { first } from "rxjs/operators";
import {DropdownPosition} from "@ng-select/ng-select";

@Component({
  selector: 'app-campaign-conversion',
  templateUrl: './campaign-conversion.component.html',
  styleUrls: ['./campaign-conversion.component.scss']
})
export class CampaignConversionComponent extends BasePaginationComponent<ConversionReport> implements OnInit, AfterViewInit {
  @ViewChild('tableReport', {static:false}) tableReport : ElementRef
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

  campaignSummaryPage: number;
  campaignSummaryPageSize: number;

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
    this.reportService.campaignDetail$.pipe(first()).subscribe(campaignDetails => {
        if (campaignDetails) {
            this.campaignName = campaignDetails.campaignName;
        }
    });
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

  showConversionDetails( campaignName: string, conversionReport: ConversionReport,
                         campaignId: number ) {
    this.isLoadingPopup = true;
    this.reportService.getConversionProducts( conversionReport.verificationId,
        conversionReport.status, campaignId, conversionReport.confirmationTime,
        conversionReport.conversionTime, this.zoneId )
        .subscribe( ( conversionProducts: ConversionProduct[] ) => {
          this.dialog.open(ConversionDetailsComponent, {
            data: {
              campaignName,
              transactionId: conversionReport.verificationId,
              conversionProducts
            },
            width: '930px',
            height: '80%',
            disableClose: false,
            panelClass: 'flexible-screen-dialog'
          });
          this.isLoadingPopup = false;
        }, error => {
          this.isLoadingPopup = false;
        } );
  }

  pageChanged($event: number) {
    this.conditions.page = $event;
    this.setPage($event);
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
}
