import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { CampaignService, FieldMappingService } from "../../../../../shared/services/";
import { MappingBaseComponent } from "../base-component/mapping-base.component";

@Component( {
    templateUrl: 'detail.component.html'
} )
export class DetailComponent extends MappingBaseComponent {

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService ) {
        super( route, campaignService, fieldMappingService );
    }

    ngOnInit() {
        this.setCampaignDetails();
    }
}