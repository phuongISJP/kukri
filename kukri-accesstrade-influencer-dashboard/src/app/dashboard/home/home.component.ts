import {
    CacheService,
    CampaignService,
    CreativeService,
    NotificationService,
    SiteService
} from 'src/app/shared/services';
import {Component, OnInit} from '@angular/core';
import {
    AcademyPost,
    BaseComponent,
    Brand,
    BrandCacheData,
    cacheName,
    CategoryTypeValue,
    CountryService,
    CreativeDetails,
    EngagementSummaryReport,
    localStorageName,
    LocalStorageService,
    MomentService,
    Notification,
    notificationStyle,
    PublisherAccountService,
    ReportService,
    RewardSummaryReport,
    ScrollCacheData,
    SummaryReportConditions
} from '../../shared';
import {Router} from '@angular/router';
import {forkJoin} from 'rxjs';
import {initialize as initializeScript} from './home-initial-script';
import {env} from 'src/environments/environment';
import {MatDialog} from '@angular/material/dialog';

@Component({
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css'],
})

export class HomeComponent extends BaseComponent implements OnInit {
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
    popUpNotifications: Notification[];
    activePopupNotificationId: number;
    openModalEvent: boolean = false;
    siteId: string = '';
    theFirstEcommerceCampaigns:  CreativeDetails[];
    theFirstFinancialCampaigns:  CreativeDetails[];
    theFirstOthersCampaigns:  CreativeDetails[];
    limitToBreakRows = 10;
    shouldBeRows = 2;
    defaultRows = 1;
    protected readonly categoryTypeValue = CategoryTypeValue;

    constructor(private router: Router,
                private publisherAccountService: PublisherAccountService,
                private reportService: ReportService,
                private countryService: CountryService,
                private localStorageService: LocalStorageService,
                private momentService: MomentService,
                private campaignService: CampaignService,
                private siteService: SiteService,
                private notificationService: NotificationService,
                private creativeService: CreativeService,
                private cacheService: CacheService,
                public dialog: MatDialog) {
        super();
    }

    ngOnInit() {
        this.siteId = this.siteService.getCurrentSiteId();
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
        this.campaignService.getCampaignsAvailableForInfluencer(this.siteId).subscribe((brandMap: any) => {
            this.ecommerceBrands = this.sortBrands(brandMap['E-Commerce']);
            this.financialBrands = this.sortBrands(brandMap['Financial']);
            this.othersBrands = this.sortBrands(brandMap['Others']);
            let ecommerceRows, financialRows, othersRows;
            if (this.ecommerceBrands.length === 1) {
                this.getBrandData(CategoryTypeValue.ecommerce, this.ecommerceBrands[0].name);
            }
            if (this.financialBrands.length === 1) {
                this.getBrandData(CategoryTypeValue.financial, this.financialBrands[0].name);
            }
            if (this.othersBrands.length === 1) {
                this.getBrandData(CategoryTypeValue.others, this.othersBrands[0].name);
            }
            this.ecommerceBrands.length > this.limitToBreakRows ? ecommerceRows = this.shouldBeRows : ecommerceRows = this.defaultRows;
            this.financialBrands.length > this.limitToBreakRows ? financialRows = this.shouldBeRows : financialRows = this.defaultRows;
            this.othersBrands.length > this.limitToBreakRows ? othersRows = this.shouldBeRows : othersRows = this.defaultRows;
            this.initScript(ecommerceRows, financialRows, othersRows);
        });
    }



    initScript(ecommerceRows, financialRows, othersRows) {
        initializeScript(ecommerceRows, financialRows, othersRows);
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
                        setTimeout(() => {
                            this.openModalEvent = true;
                        }, 2000)
                    }
                }
            }
        );
    }
    getBrandData(category : string, currentBrandName: string) {
        let creatives = [];
            this.creativeService.findCreatives(this.siteId, null, currentBrandName, null, null, null, 1)
        .subscribe(
            (brandDetails) => {
                if (brandDetails && brandDetails.length > 0) {
                    creatives = brandDetails[0].creatives;
                } else {
                    creatives = [];
                }
                switch (category) {
                    case CategoryTypeValue.ecommerce:
                        this.theFirstEcommerceCampaigns = creatives
                        break;
                    case CategoryTypeValue.financial:
                        this.theFirstFinancialCampaigns = creatives
                        break;
                    case CategoryTypeValue.others:
                        this.theFirstOthersCampaigns = creatives
                }
            },
            error => {

            });
    }
    redirectTo(id: string, creatives: CreativeDetails[], brands: Brand[]) {
        const searchCacheData: BrandCacheData = new BrandCacheData(creatives, brands);
        const scrollCacheData: ScrollCacheData = new ScrollCacheData(searchCacheData, this.getScrollY());
        this.cacheService.set(cacheName.brand, scrollCacheData);
        this.router.navigate(['/dashboard/details/', id]);
    }
    getScrollY() {
        return window.scrollY;
    }
}
