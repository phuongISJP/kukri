import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component( {
    templateUrl: "conversion-field-mapping.component.html"
} )

export class ConversionFieldMappingComponent {
    protected campaignId: number;
    protected campaignName: string;

    constructor( protected route: ActivatedRoute ) {
    }

    ngOnInit() {
        this.route.firstChild.params.subscribe(
            parameter => {
                this.campaignId = parameter[ 'campaignId' ];
                this.campaignName = this.findCampaignName( this.campaignId );
            }
        )
    }

    findCampaignName( campaignId: number ): string {
        return "Shopee Malaysia";
    }
}