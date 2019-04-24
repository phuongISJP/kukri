import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component( {
    templateUrl: "conversion-field-mapping.component.html"
} )

export class ConversionFieldMappingComponent {
    private campaignId: number;
    private campaignName: string;

    constructor( private route: ActivatedRoute ) {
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