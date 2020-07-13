import { Component, OnInit } from '@angular/core';
import { CampaignSettingBaseComponent } from "../campaign-setting.base.component";
import { ActivatedRoute } from "@angular/router";
import { CampaignService, CountryService } from "../../../../shared/services/common";

@Component( {
    selector: 'app-details',
    templateUrl: './details.component.html'
} )
export class DetailsComponent extends CampaignSettingBaseComponent implements OnInit {

    constructor( protected activatedRoute: ActivatedRoute, protected countryService: CountryService, protected  campaignService: CampaignService ) {
        super( activatedRoute, countryService, campaignService );
        this.isDetailsPage = true;
    }

    ngOnInit() {
        super.ngOnInit();
    }
}
