import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignsDetailsComponent } from '../campaigns-details';
import {
    AlertsService,
    CampaignService,
    CountryService,
    CreativeService,
    DeviceService,
    LocalizationService,
    LocalStorageService,
    PagesService,
    PublisherAccountService,
    ReferralService,
    SiteService,
} from '../../../../shared';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { MatDialog } from '@angular/material/dialog';
import { Clipboard } from "@angular/cdk/clipboard";

@Component( {
    selector: 'app-campaigns-details',
    templateUrl: '../campaigns-details/campaigns-details.component.html',
    styleUrls: [ '../campaigns-details/campaigns-details.component.scss'],
})

export class AvailableCampaignsComponent extends CampaignsDetailsComponent {
    isLoading: boolean = false;

    constructor(protected route: ActivatedRoute, protected campaignService: CampaignService, protected siteService: SiteService,
            protected creativeService: CreativeService, protected ngNavigatorShareService: NgNavigatorShareService,
            protected router: Router, protected localStorageService: LocalStorageService, protected publisherAccountService: PublisherAccountService,
            protected countryService: CountryService, protected referralService: ReferralService, protected pageService: PagesService,
            protected deviceService: DeviceService, protected alertService: AlertsService, protected localizationService: LocalizationService,
            protected dialog: MatDialog, protected clipboard: Clipboard) {
        super(route, campaignService, siteService, creativeService, ngNavigatorShareService, router, localStorageService,
          publisherAccountService, countryService, referralService, pageService, deviceService, alertService, localizationService, dialog, clipboard);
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
