import { Component } from '@angular/core';
import { BaseComponent } from '../../../shared/components';
import { slideInOutAnimation } from 'src/app/shared/animations';
import { ConversionReport } from '../../../shared/models';
import { CountryService, ReportService, SiteService } from '../../../shared/services';
import { ActivatedRoute } from '@angular/router';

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

    public constructor(
        private route: ActivatedRoute,
        private countryService: CountryService,
        private reportService: ReportService,
        private siteService: SiteService ) {
        super();
    }

    ngOnInit() {
        this.countryCode = this.countryService.getCountryCode();
        this.route.params.subscribe( params => {
            let transactionId = params['transactionId'];
            this.reportService.getRewardDetail( transactionId, this.siteService.getCurrentSiteId() ).subscribe(
                ( conversionReport: ConversionReport ) => {
                    this.conversionReport = conversionReport;
                } );
        } );
    }

}