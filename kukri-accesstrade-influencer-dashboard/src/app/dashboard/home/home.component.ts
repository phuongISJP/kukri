import {CampaignService, NotificationService, SiteService} from 'src/app/shared/services';
import {Component, OnInit} from '@angular/core';
import {BaseComponent} from '../../shared/components/base.component';
import {
    PublisherAccountService,
    ReportService,
    CountryService,
    LocalStorageService,
    MomentService
} from '../../shared/services';
import {
    AcademyPost,
    RewardSummaryReport,
    EngagementSummaryReport,
    SummaryReportConditions,
    Brand,
    Notification,
} from '../../shared/models';
import {Router} from '@angular/router';
import {
    localStorageName, notificationStyle, notificationType
} from '../../shared/constants';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {initialize as initializeScript} from './home-initial-script';
import {env} from 'src/environments/environment';
import { MatDialog } from '@angular/material/dialog';
import { NotificationComponent } from 'src/app/shared';

@Component({
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css'],
})

export class HomeComponent extends BaseComponent implements OnInit {
    readonly blogSlideConfig: any = {
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '20%'
    };
    academySeeMoreUrl = '';
    shareSponsoredAdLinkPost = new AcademyPost('assets/images/accesstrade-academy.png', '', 'How to share sponsored ad link in Facebook?');
    academyData = [this.shareSponsoredAdLinkPost];
    rewardSummaryReport: RewardSummaryReport;
    engagementSummaryReport: EngagementSummaryReport;
    zoneId: string;
    countryCode: string;
    conditions: SummaryReportConditions;
    ecommerceBrands: Brand[] = [];
    financialBrands: Brand[] = [];
    othersBrands: Brand[] = [];
    keyword = '';
    inpageLink = '';
    hasPageLink = false;
    notifications: Notification[];
    popUpNotifications: Notification[];
    notificationStyle = notificationStyle;
    notificationType = notificationType;
    activePopupNotificationId: number;

    constructor(private router: Router,
                private publisherAccountService: PublisherAccountService,
                private reportService: ReportService,
                private countryService: CountryService,
                private localStorageService: LocalStorageService,
                private momentService: MomentService,
                private campaignService: CampaignService,
                private siteService: SiteService,
                private notificationService: NotificationService,
                public dialog: MatDialog) {
        super();
    }

    ngOnInit() {
        this.handleHomeComponent();
        this.openNotificationDialog();
    }

    public openSearch() {
        this.router.navigate(['/dashboard/product-search']);
    }

    initConditions() {
        const fromDate: string = this.momentService.getMonthToday();
        const toDate: string = this.momentService.getMonthToday();
        this.conditions = new SummaryReportConditions(fromDate, toDate);
    }

    getSummaryReport() {
        this.countryService.getZoneId().subscribe(
            (zoneId: string) => {
                this.zoneId = zoneId;
                forkJoin(
                    [
                        this.reportService.getMonthlyEngagementReport(this.conditions, this.zoneId),
                        this.reportService.getRewardsSummaryReport()]
                )
                    .subscribe(data => {
                            this.engagementSummaryReport = data[0];
                            this.rewardSummaryReport = data[1];
                            this.hideLoader();
                        }
                    );
            }
        );
    }

    getCategoryCampaigns() {
        const siteId = this.siteService.getCurrentSiteId();
        this.campaignService.getCampaignsAvailableForInfluencer(siteId).subscribe((brandMap: any) => {
            this.ecommerceBrands = this.sortBrands(brandMap['E-Commerce']);
            this.financialBrands = this.sortBrands(brandMap['Financial']);
            this.othersBrands = this.sortBrands(brandMap['Others']);
            this.initScript();
        });
    }

    initScript() {
        initializeScript();
    }

    redirectSearch(keyword: string) {
        if (keyword) {
            this.router.navigateByUrl(`/dashboard/search?keyword=${keyword}`);
        }
    }

    redirectBrand(categoryName: string, brandName: string) {
        this.router.navigate(['dashboard', categoryName, 'brand-details'], {queryParams: {brand: this.encodeURIComponent(brandName)}});
    }

    private sortBrands(brands: Brand[]): Brand[] {
        return brands.sort((a, b) => (a.name > b.name) ? 1 : (a.name < b.name) ? -1 : 0);
    }

    handleHomeComponent() {
        this.countryCode = this.localStorageService.getStringItem(localStorageName.countryCode);
        this.publisherAccountService.generateSingleSignOnKey().subscribe((res: string) => {
            const aes256Secret = res;
            this.academySeeMoreUrl = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=influencer-marketing-19`;
            this.shareSponsoredAdLinkPost.link = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=how-to-share-sponsored-ad-link-in-facebook-2519`;
            this.inpageLink = env.inpageLink + `${aes256Secret}`;
        });
        this.initConditions();
        this.getSummaryReport();
        this.getCategoryCampaigns();
        this.hasPageLink = env.allowAccessInpageLinks[this.countryCode];
    }

    openNotificationDialog(notifications?: Notification[]) {
        this.notificationService.listNotifications().subscribe(
            (res) => {
                if (res.length > 0) {
                    this.popUpNotifications = res.filter(notification => {
                        return ((notification.style == notificationStyle.carousel_popup_onece) && !notification.isViewed) ||
                            ((notification.style == notificationStyle.carousel_popup_every_time)
                            && this.localStorageService.getBooleanItem(localStorageName.isReloaded))
                    });
                    if (this.popUpNotifications.length > 0) {
                        this.activePopupNotificationId = this.popUpNotifications[0].id;
                        this.openDialog();
                    }
                }
            }
        );
    }
    
    openDialog(): void {
        this.dialog.open(NotificationComponent, {
            width: '600px',
            data : this.popUpNotifications
        });
    }
}
