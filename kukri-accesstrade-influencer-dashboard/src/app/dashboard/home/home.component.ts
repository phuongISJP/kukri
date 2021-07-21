import { AfterViewInit, Component, ElementRef, Inject, OnInit } from '@angular/core';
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
    SummaryReportConditions
} from '../../shared/models';
import { Router } from '@angular/router';
import {
    localStorageName
} from '../../shared/constants'
import { forkJoin } from 'rxjs/observable/forkJoin';
import { initialize as initializeScript } from './home-initial-script'

@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css', '../product-search/search-box.css'],
})

export class HomeComponent extends BaseComponent implements OnInit, AfterViewInit {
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

    constructor( private router: Router, private publisherAccountService: PublisherAccountService,
        private reportService: ReportService,
        private countryService: CountryService,
        private localStorageService: LocalStorageService,
        private momentService: MomentService ) {
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.publisherAccountService.generateSingleSignOnKey().subscribe(( res: string ) => {
            const aes256Secret = res;
            this.academySeeMoreUrl = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=influencer-marketing-19`;
            this.shareSponsoredAdLinkPost.link = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=how-to-share-sponsored-ad-link-in-facebook-2519`;
        });
        this.initConditions();
        this.countryCode = this.localStorageService.getStringItem( localStorageName.countryCode );
        this.getSummaryReport();
    }

    ngAfterViewInit() {
        initializeScript();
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
}
