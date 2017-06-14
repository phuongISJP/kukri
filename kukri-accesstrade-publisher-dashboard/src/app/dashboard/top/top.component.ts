import { Component } from '@angular/core';
import { TranslateService } from 'ng2-translate';

import { SummaryReports, Campaign, Notification, PopupConfiguration } from "../../shared/models";
import { ReportService, NumberService, CampaignService, NotificationService, SiteService } from '../../shared/services';
import { summaryReportDecimalFormat, summaryReportPercentageFormat, notificationType } from '../../shared/constants';
import {Site} from "../../shared/models/account-settings/site.model";
import {siteStatus} from "../../shared/constants/account-settings";

@Component( {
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
        this.setPopupConfiguration();

        this.notificationService.listNotifications()
            .flatMap(( notifications: Notification[] ) => {
                this.notifications = notifications;
                return this.campaignService.getLatestCampaigns();
            })
            .flatMap(( latestCampaigns: Campaign[] ) => {
                this.latestCampaigns = latestCampaigns;
                return this.campaignService.getPromotedCampaigns();
            })
            .flatMap(( promotedCampaigns: Campaign[] ) => {
                this.promotedCampaigns = promotedCampaigns;
                return this.reportService.getSummaryReport();
            })
            .subscribe(( summaryReports: SummaryReports ) => {
                this.summaryReports = summaryReports;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });

    }

    setPopupConfiguration(){
        this.popupConfiguration.title = "Guideline";
        this.popupConfiguration.message = "Your site need to be approve first!";
        this.popupConfiguration.successButtonName = "Ok";
    }

}