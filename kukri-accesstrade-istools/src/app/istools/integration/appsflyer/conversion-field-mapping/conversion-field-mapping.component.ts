import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { CampaignService } from "../../../../shared/services/";

@Component( {
    templateUrl: "conversion-field-mapping.component.html"
} )

export class ConversionFieldMappingComponent {
    protected campaignId: number;
    protected campaignName: string;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService ) {
    }

    ngOnInit() {
        this.setCampaignDetails();
    }

    setCampaignDetails() {
        this.route.firstChild.params.subscribe(
            parameter => {
                console.log("change param");
                this.campaignId = parameter[ 'campaignId' ];
                this.campaignService.getCampaignName( this.campaignId )
                    .subscribe(
                        ( campaignName: string ) => {
                            this.campaignName = campaignName;
                        } );

            }
        );
    }
}