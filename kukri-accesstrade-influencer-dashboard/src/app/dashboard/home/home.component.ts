import { fadeInOutAnimation } from '../../shared/animations/index';
import { Component } from '@angular/core';
import { BaseComponent } from '../../shared/components/base.component';
import { Router } from '@angular/router';
import {
    ReportService,
    CountryService,
    LocalStorageService,
    MomentService
} from '../../shared/services';
import {
    RewardSummaryReport,
    EngagementSummaryReport,
    SummaryReportConditions
} from '../../shared/models';
import {
    localStorageName
} from '../../shared/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

const defaultImageUrl = 'https://contents.mediadecathlon.com/p1800842/k$6765acac865b869ed3a09c0be4f9da42/mh150-men-s-modular-mountain-trekking-pants-grey.jpg';

@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css', '../product-search/search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})

export class HomeComponent extends BaseComponent {
    public blog;
    rewardSummaryReport: RewardSummaryReport;
    engagementSummaryReport: EngagementSummaryReport;
    zoneId: string;
    countryCode: string;
    alertFailSwitch: boolean;
    conditions: SummaryReportConditions;
    constructor( private router: Router,
        private reportService: ReportService,
        private countryService: CountryService,
        private localStorageService: LocalStorageService,
        private momentService: MomentService) {
        super();
    }
    ngOnInit() {
        this.showLoader();
        this.initConditions();
        this.blog = this.blogdata;
        this.countryCode = this.localStorageService.getStringItem( localStorageName.countryCode );
        this.getSummaryReport();
    }

    initConditions() {
        let fromDate: string = this.momentService.getMonthToday();
        let toDate: string = this.momentService.getMonthToday();
        this.conditions = new SummaryReportConditions( fromDate, toDate );
    }

    public blogSlideConfig: any = {
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '20%'
    };

    private blogdata = [{
        image: defaultImageUrl,
        date: '25 January 2018',
        title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
        by: 'John Dio'
    }, {
        image: defaultImageUrl,
        date: '26 January 2018',
        title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
        by: 'John Dio'
    }, {
        image: defaultImageUrl,
        date: '27 January 2018',
        title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
        by: 'John Dio'
    }, {
        image: defaultImageUrl,
        date: '28 January 2018',
        title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
        by: 'John Dio'
    }]

    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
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
                    },
                    error => {
                        this.showFailedAlert();
                        this.setDefaultRewardDetails();
                        this.hideLoader();
                    }
                    );
            },
            error => {
                this.showFailedAlert();
                this.setDefaultRewardDetails();
                this.hideLoader();
            }
        );
    }

    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    setDefaultRewardDetails(){
        this.engagementSummaryReport = new EngagementSummaryReport();
        this.rewardSummaryReport = new RewardSummaryReport();
    }

}
