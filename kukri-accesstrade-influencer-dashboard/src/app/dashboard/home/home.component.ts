import { CampaignService, SiteService } from 'src/app/shared/services';
import { Component, OnInit } from '@angular/core';
import { BaseComponent } from '../../shared/components/base.component';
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
    Site
} from '../../shared/models';
import { Router } from '@angular/router';
import {
    localStorageName, OnboardingQuestionProgresses, siteStatus
} from '../../shared/constants'
import { forkJoin } from 'rxjs/observable/forkJoin';
import { initialize as initializeScript } from './home-initial-script'

@Component( {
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
    shareSponsoredAdLinkPost = new AcademyPost( 'assets/images/accesstrade-academy.png', '', 'How to share sponsored ad link in Facebook?' );
    academyData = [this.shareSponsoredAdLinkPost];
    rewardSummaryReport: RewardSummaryReport;
    engagementSummaryReport: EngagementSummaryReport;
    zoneId: string;
    countryCode: string;
    conditions: SummaryReportConditions;
    ecommerceBrands: Brand[] = [];
    financialBrands: Brand[] = [];
    othersBrands: Brand[] = [];
    keyword: string = "";

    constructor( private router: Router, private publisherAccountService: PublisherAccountService,
        private reportService: ReportService,
        private countryService: CountryService,
        private localStorageService: LocalStorageService,
        private momentService: MomentService,
        private campaignService: CampaignService,
        private siteService: SiteService ) {
        super();
    }

    ngOnInit() {
        this.checkOnboardingQuestionProgress();
    }

    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }

    initConditions() {
        let fromDate: string = this.momentService.getMonthToday();
        let toDate: string = this.momentService.getMonthToday();
        this.conditions = new SummaryReportConditions( fromDate, toDate );
    }

    getSummaryReport() {
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
                forkJoin( [this.reportService.getMonthlyEngagementReport( this.conditions, this.zoneId ), this.reportService.getRewardsSummaryReport()] )
                    .subscribe( data => {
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
        this.campaignService.getCampaignsAvailableForInfluencer( siteId ).subscribe( ( brandMap: any ) => {
            this.ecommerceBrands = this.sortBrands( brandMap[ 'E-Commerce' ] );
            this.financialBrands = this.sortBrands( brandMap[ 'Financial' ] );
            this.othersBrands = this.sortBrands( brandMap[ 'Others' ] );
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

    redirectBrand(categoryName: string, brandName: string){
        this.router.navigate(['dashboard', categoryName, 'brand-details'], {queryParams: {brand: this.encodeURIComponent(brandName)}});
    }

    private sortBrands(brands: Brand[]): Brand[] {
        return brands.sort( (a, b) => ( a.name > b.name ) ? 1 : ( a.name < b.name ) ? -1 : 0 );
    }

    checkOnboardingQuestionProgress() {
        this.showLoader();
        forkJoin( [
            this.siteService.listSites(),
            this.publisherAccountService.getOnboardingQuestionProgress()
        ] ).subscribe(
            ( [sites, onboardingQuestionProgress] ) => {
                const approvedSite: Site = sites.find( site => site.status == siteStatus.approved );
                switch ( onboardingQuestionProgress ) {
                    case OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT: {
                        if ( approvedSite ) {
                            this.router.navigate( ['/dashboard/onboarding-question/first-question/edit-account', approvedSite.id] );
                        } else {
                            this.router.navigate( ['/dashboard/onboarding-question/first-question/add-account'] );
                        }
                        break;
                    }
                    case OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE: {
                        this.router.navigate( ['/dashboard/onboarding-question/second-question'] );
                        break;
                    }
                    case OnboardingQuestionProgresses.CONTACT_INFO: {
                        this.router.navigate( ['/dashboard/onboarding-question/third-question'] );
                        break;
                    }
                    default: {
                        this.handleHomeComponent(approvedSite);
                        break;
                    }
                }
                this.hideLoader();
            } );
    }

    setCurrentSite(approvedSite: Site) {
        this.siteService.setCurrentSiteId(approvedSite ? approvedSite.id : null);
    }

    handleHomeComponent(approvedSite: Site){
        this.publisherAccountService.generateSingleSignOnKey().subscribe(( res: string ) => {
            const aes256Secret = res;
            this.academySeeMoreUrl = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=influencer-marketing-19`;
            this.shareSponsoredAdLinkPost.link = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=how-to-share-sponsored-ad-link-in-facebook-2519`;
        });
        this.setCurrentSite(approvedSite);
        this.initConditions();
        this.countryCode = this.localStorageService.getStringItem( localStorageName.countryCode );
        this.getSummaryReport();
        this.getCategoryCampaigns();
    }
}
