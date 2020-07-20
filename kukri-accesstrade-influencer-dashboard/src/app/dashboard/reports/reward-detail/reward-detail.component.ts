import { Component } from '@angular/core';
import { BaseComponent } from '../../../shared/components';
import { slideInOutAnimation } from 'src/app/shared/animations';
import { ConversionReport, RewardReport } from '../../../shared/models';
import { CountryService, ReportService, SiteService } from '../../../shared/services';
import { ActivatedRoute, Router } from '@angular/router';

@Component( {
    selector: 'app-reward-detail',
    templateUrl: './reward-detail.component.html',
    styleUrls: ['../reports.component.css', './reward-detail.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
} )

export class RewardDetailComponent extends BaseComponent {
    countryCode: string;
    conversionReport: ConversionReport;
    zoneId: string;

    public constructor(
        private route: ActivatedRoute,
        private countryService: CountryService,
        private reportService: ReportService,
        private router: Router,
        private siteService: SiteService ) {
        super();
    }

    ngOnInit() {
        this.countryCode = this.countryService.getCountryCode();
        this.countryService.getZoneId().subscribe(
            ( zoneId: string ) => {
                this.zoneId = zoneId;
            } );
        this.loadRewardDetail();
    }

    loadRewardDetail() {
        this.showLoader();
        const status = this.getParameter( 'status' );
        const conversionTime = this.getParameter( 'conversionTime' );
        const transactionId = this.getParameter( 'transactionId' );
        this.reportService.getRewardDetail( transactionId, status, conversionTime, this.siteService.getCurrentSiteId(), this.zoneId ).subscribe(
            ( conversionReport: ConversionReport ) => {
                this.conversionReport = conversionReport;
                this.hideLoader();
            }, error => {
                this.hideLoader();
                this.navigatePageNotFound();
            });
    }

    getParameter( parameterName: string ): string {
        return this.route.snapshot.queryParams[parameterName];
    }

    navigatePageNotFound() {
        this.router.navigate( ['/dashboard/404'] );
    }
}