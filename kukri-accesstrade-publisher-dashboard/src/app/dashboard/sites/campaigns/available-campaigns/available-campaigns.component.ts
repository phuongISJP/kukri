import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CampaignsDetailsComponent } from '../campaigns-details/campaigns-details.component';
import { CampaignService, SiteService } from '../../../../shared/services';

@Component( {
    selector: 'app-campaigns-details',
    templateUrl: '../campaigns-details/campaigns-details.component.html',
    styleUrls: [ '../campaigns-details/campaigns-details.component.css']
})

export class AvailableCampaignsComponent extends CampaignsDetailsComponent {
    isLoading: boolean = false;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected siteService: SiteService ) { 
        super( route, campaignService, siteService );
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            const campaignId: number = parseInt( params['id'] );
            const keyword: string = params['name'];
            if ( campaignId && keyword ) {
                super.ngOnInit();
            }
            this.isLoading = false;
        });
    }
} 