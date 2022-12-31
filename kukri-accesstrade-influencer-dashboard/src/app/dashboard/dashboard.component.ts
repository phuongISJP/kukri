import {ChangeDetectorRef, Component, OnInit, Renderer2} from '@angular/core';
import {Router} from '@angular/router';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {BaseComponent, NotificationComponent} from '../shared/components';
import {
    chatWidgetScriptId, countryCodes, localStorageName, notificationStyle,
    notificationType, OnboardingQuestionProgresses, siteStatus
} from '../shared/constants';
import {Site} from '../shared/models';
import {LocalStorageService, NotificationService, PublisherAccountService, SiteService} from '../shared/services';
import {Notification} from '../shared/models/notification.model';
import {MatDialog} from '@angular/material/dialog';

@Component({
    selector: 'app-dashboard',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends BaseComponent implements OnInit {
    isCurrentSiteLoaded: boolean = false;
    notifications: Notification[];
    popUpNotifications: Notification[];
    notificationStyle = notificationStyle;
    notificationType = notificationType;
    activePopupNotificationId: number;

    constructor(private siteService: SiteService,
                private publisherAccountService: PublisherAccountService,
                private router: Router,
                private localStorageService: LocalStorageService,
                private renderer2: Renderer2,
                private notificationService: NotificationService,
                public dialog: MatDialog,
    ) {
        super();
    }

    ngOnInit() {
        this.checkOnboardingQuestionProgress();
        this.insertChatWidget();
        this.openNotificationDialog();
    }

    checkOnboardingQuestionProgress() {
        this.showLoader();
        forkJoin([
            this.siteService.listSites(),
            this.publisherAccountService.getOnboardingQuestionProgress()
        ]).subscribe(
            ([sites, onboardingQuestionProgress]) => {
                const approvedSite: Site = sites.find(site => site.status == siteStatus.approved);
                this.isCurrentSiteLoaded = true;
                if (this.localStorageService.getBooleanItem(localStorageName.isSingleSignOn)) {
                    onboardingQuestionProgress = OnboardingQuestionProgresses.FINISH;
                } else {
                    this.saveSingleSignOn();
                }
                switch (onboardingQuestionProgress) {
                    case OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT: {
                        if (approvedSite) {
                            this.router.navigate(['/dashboard/onboarding-question/first-question/edit-account', approvedSite.id]);
                        } else {
                            this.router.navigate(['/dashboard/onboarding-question/first-question/add-account']);
                        }
                        break;
                    }
                    case OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE: {
                        this.router.navigate(['/dashboard/onboarding-question/second-question']);
                        break;
                    }
                    case OnboardingQuestionProgresses.CONTACT_INFO: {
                        this.router.navigate(['/dashboard/onboarding-question/third-question']);
                        break;
                    }
                    default: {
                        this.setCurrentSite(approvedSite);
                        break;
                    }
                }
                this.hideLoader();
            });
    }

    setCurrentSite(approvedSite: Site) {
        this.siteService.setCurrentSiteId(approvedSite ? approvedSite.id : null);
    }

    saveSingleSignOn() {
        this.localStorageService.setBooleanItem(localStorageName.isSingleSignOn, false);
    }

    insertChatWidget() {
        const countryCode = this.localStorageService.getStringItem(localStorageName.countryCode);
        if (countryCode === countryCodes.indonesia) {
            const s = document.createElement('script');
            const scriptId = chatWidgetScriptId;
            s.src = 'https://cdn.bitrix24.com/b11459819/crm/site_button/loader_6_1dpk8s.js' + '?' + (Date.now() / 60000 | 0);
            s.async = true;
            s.id = scriptId;
            const oldScript = document.getElementById(scriptId);
            if (!oldScript) {
                this.renderer2.appendChild(document.body, s);
            }
        }
    }

    getNotification() {
        this.notificationService.listNotifications().subscribe({
            next: (res) => {
                this.notifications = res;
            }
        });
    }
    
    openNotificationDialog(notifications?: Notification[]) {
        this.notificationService.listNotifications().subscribe(
            (res) => {
                if (res.length > 0) {
                    this.popUpNotifications = res.filter(notification => {
                        return ((notification.style == notificationStyle.popup_onece || notification.style == notificationStyle.carousel_popup_onece)
                                && !notification.isViewed) ||
                            ((notification.style == notificationStyle.popup_every_time || notification.style == notificationStyle.carousel_popup_every_time)
                                && this.localStorageService.getBooleanItem(localStorageName.isReloaded));
                    });
                    if (this.popUpNotifications.length > 0) {
                        this.activePopupNotificationId = this.popUpNotifications[0].id;

                        const dialogRef = this.dialog.open(NotificationComponent, {
                            width: '600px',
                            data : this.popUpNotifications
                        });
                        dialogRef.afterClosed().subscribe(result => {
                            console.log('The dialog was closed',  result);
                        });
                    }
                }
            }
        );
    }
}
