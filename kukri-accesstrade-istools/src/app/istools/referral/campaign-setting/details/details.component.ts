import { Component, OnInit } from '@angular/core';
import { CampaignSettingBaseComponent } from '../campaign-setting.base.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignService, CountryService, PermissionService } from '../../../../shared';

@Component( {
    selector: 'app-details',
    templateUrl: './details.component.html'
} )
export class DetailsComponent extends CampaignSettingBaseComponent implements OnInit {
    campaignId: string;

    constructor( protected countryService: CountryService,
                 protected campaignService: CampaignService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute ) {
        super( countryService, campaignService, permissionService, router, route );
        this.isDetailPage = true;
    }

    ngOnInit() {
        super.ngOnInit();
    }
}
