import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignsDetailsComponent } from '../campaigns-details/campaigns-details.component';
import {
    CampaignService,
    CountryService,
    CreativeService,
    LocalStorageService,
    SiteService,
    PublisherAccountService,
    ReferralService, PagesService, DeviceService
} from '../../../../shared/services';
import { NgNavigatorShareService } from 'ng-navigator-share';

@Component( {
    selector: 'app-campaigns-details',
    templateUrl: '../campaigns-details/campaigns-details.component.html',
    styleUrls: [ '../campaigns-details/campaigns-details.component.scss']
})

export class AvailableCampaignsComponent extends CampaignsDetailsComponent {
    isLoading: boolean = false;

    constructor(protected route: ActivatedRoute, protected campaignService: CampaignService, protected siteService: SiteService,
            protected creativeService: CreativeService, protected ngNavigatorShareService: NgNavigatorShareService,
            protected router: Router, protected localStorageService: LocalStorageService, protected publisherAccountService: PublisherAccountService,
            protected countryService: CountryService, protected referralService: ReferralService, protected pageService: PagesService,
            protected deviceService: DeviceService) {
        super(route, campaignService, siteService, creativeService, ngNavigatorShareService, router, localStorageService, publisherAccountService, countryService, referralService, pageService, deviceService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            const campaignId: number = parseInt( params['id'] );
            const keyword: string = params['name'];
            if ( campaignId && keyword ) {
                super.ngOnInit();
            }
        });
    }
} 
