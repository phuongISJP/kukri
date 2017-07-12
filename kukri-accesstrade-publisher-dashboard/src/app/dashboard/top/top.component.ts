import { Component } from '@angular/core';
import { TranslateService } from 'ng2-translate';

import { SummaryReports, Campaign, Notification, PopupConfiguration } from "../../shared/models";
import { ReportService, NumberService, CampaignService, NotificationService, SiteService } from '../../shared/services';
import { summaryReportDecimalFormat, summaryReportPercentageFormat, notificationType, localStorageName, defaultPopupActionsButtonName, defaultPopupOptions } from '../../shared/constants';
import { Site } from "../../shared/models/account-settings/site.model";
import { siteStatus } from "../../shared/constants/account-settings";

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


  constructor(
    private reportService: ReportService,
    private numberService: NumberService,
    private campaignService: CampaignService,
    private notificationService: NotificationService,
    private translate: TranslateService,
    private siteService: SiteService) {
  }

  ngOnInit() {
    this.isLoading = true;
    this.popupConfiguration = new PopupConfiguration();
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
        return this.reportService.getSummaryReport();
      })
      .subscribe((summaryReports: SummaryReports) => {
        this.summaryReports = summaryReports;
        this.isLoading = false;
      },
      error => {
        this.isFailed = true;
        this.isLoading = false;
      });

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

  closePopup() {
    this.isShowPopupAllow = false;
    localStorage[localStorageName.canShowNoActiveSitePopup] = Number(this.isShowPopupAllow);
  }

}

