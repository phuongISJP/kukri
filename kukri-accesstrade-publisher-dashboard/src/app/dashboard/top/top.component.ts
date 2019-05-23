import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import {
    Campaign,
    Notification,
    PopupConfiguration,
    Site,
    SummaryReports,
    SummaryReportConditions
} from "../../shared/models";
import {
    CampaignService,
    CountryService,
    NotificationService,
    NumberService,
    ReportService,
    SiteService,
    MomentService,
    DateRangePickerService
} from '../../shared/services';
import {
    defaultPopupActionsButtonName,
    defaultPopupOptions,
    localStorageName,
    notificationType,
    siteStatus,
    summaryReportDecimalFormat,
    summaryReportPercentageFormat
} from '../../shared/constants';

@Component({
  templateUrl: 'top.component.html'
})

export class TopComponent {
  isLoading: boolean;
  isFailed: boolean;
  summaryReports: SummaryReports;
  summaryReportDecimalFormat: string = summaryReportDecimalFormat;
  summaryReportPercentageFormat: string = summaryReportPercentageFormat;
  promotedCampaigns: Campaign[];
  latestCampaigns: Campaign[];
  notifications: Notification[];
  notificationType: any = notificationType;
  popupConfiguration: PopupConfiguration;
  hasApprovedSite: boolean = false;
  allSitesHaveBeenRejected: boolean = true;
  isShowPopupAllow: boolean = false;
  currencyCode: string;
  conditions: SummaryReportConditions;
  dateRangePicker: any;
  zoneId: string;

  constructor(
    private reportService: ReportService,
    protected numberService: NumberService,
    private campaignService: CampaignService,
    private notificationService: NotificationService,
    private siteService: SiteService,
    private countryService: CountryService,
    private momentService: MomentService,
    private dateRangePickerService: DateRangePickerService) {
  }

  ngOnInit() {
    this.isLoading = true;
    this.popupConfiguration = new PopupConfiguration();
    this.initConditions();
    this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
    this.checkSite();
    this.notificationService.listNotifications()
      .flatMap((notifications: Notification[]) => {
        this.notifications = notifications;
        return this.campaignService.getLatestCampaigns();
      })
      .flatMap((latestCampaigns: Campaign[]) => {
        this.latestCampaigns = latestCampaigns;
        return this.campaignService.getPromotedCampaigns();
      })
      .flatMap((promotedCampaigns: Campaign[]) => {
        this.promotedCampaigns = promotedCampaigns;
        return this.countryService.getZoneId();
      })
      .flatMap((zoneId: string) => {
        this.zoneId = zoneId;
        return this.reportService.getSummaryReport( this.conditions, this.zoneId );
      })
      .subscribe((summaryReports: SummaryReports) => {
        this.summaryReports = summaryReports;
        this.isLoading = false;
      },
      error => {
        this.isFailed = true;
        this.isLoading = false;
      });

    this.setCurrency();
  }

  initConditions() {
      const fromDate: string = this.momentService.getDateToday();
      const toDate: string = this.momentService.getDateToday();
      const compareFromDate: string = this.momentService.getDateDaysBefore( 1 );
      const compareToDate: string = this.momentService.getDateDaysBefore( 1 );
      this.conditions = new SummaryReportConditions( fromDate, toDate, compareFromDate, compareToDate );
  }

  initDateRangePicker( fromDate: string, toDate: string ) {
      this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
      console.log( this.dateRangePicker );
  }

  onDateRangeSelected( momentRange: any ) {
      this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
      this.conditions.toDate = this.momentService.formatDate( momentRange.end );
      this.showReport();
  }

  setPopupConfiguration() {
    let canShowNoActiveSitePopup: boolean = Boolean(Number(localStorage[localStorageName.canShowNoActiveSitePopup]));
    if (canShowNoActiveSitePopup && (!this.hasApprovedSite || this.allSitesHaveBeenRejected)) {
      this.isShowPopupAllow = true;
      this.popupConfiguration.title = defaultPopupOptions.infoTitle;
      this.popupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
      let popupMessage: string = "Your website is currently undergoing our approval process. When it has been approved, the campaigns that you can apply for will be displayed to you. Please wait until the approval process finishes.";
      if (this.allSitesHaveBeenRejected) {
        popupMessage = "Your website has been rejected by our approval process. Please make sure that your website's data is correct and register it again.";
      }
      this.popupConfiguration.message = popupMessage;
    }
  }

  checkSite() {
    if (this.siteService.getCurrentSiteId()) {
      this.allSitesHaveBeenRejected = false;
      this.hasApprovedSite = true;
      return;
    }

    this.siteService.listSites().subscribe(
      (sites: Site[]) => {
        if (sites.length) {
          for (let i: number = 0; i < sites.length; i++) {
            if (sites[i].status != siteStatus.rejected) {
              this.allSitesHaveBeenRejected = false;
            }
            if (sites[i].status == siteStatus.approved) {
              this.siteService.setCurrentSiteId(sites[i].id);
              this.hasApprovedSite = true;
              return;
            }
          }
          this.setPopupConfiguration();
        }
      }
    );
  }

  setCurrency(){
      this.countryService.getCurrency().subscribe(
          ( currency: string ) => {
              this.currencyCode = currency;
          }
      );
  }

  closePopup() {
    this.isShowPopupAllow = false;
    localStorage[localStorageName.canShowNoActiveSitePopup] = Number(this.isShowPopupAllow);
  }

  showReport() {
      this.isLoading = true;
      this.reportService.getSummaryReport( this.conditions, this.zoneId ).subscribe((summaryReports: SummaryReports) => {
          this.summaryReports = summaryReports;
          this.isLoading = false;
        },
        error => {
          this.isFailed = true;
          this.isLoading = false;
        });
  }
}

