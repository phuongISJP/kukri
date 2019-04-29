import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component( {
    templateUrl: "conversion-field-mapping.component.html"
} )

export class ConversionFieldMappingComponent {
    protected campaignId: number;
    protected campaignName: string;
    protected errorMessage: string = '';
    protected isFailed: boolean = false;

    constructor( protected route: ActivatedRoute ) {
    }

    ngOnInit() {
        this.setCampaignIdAndName();
    }

    setCampaignIdAndName() {
        this.route.firstChild.params.subscribe(
            parameter => {
                this.campaignId = parameter[ 'campaignId' ];
                this.campaignName = this.findCampaignName( this.campaignId );
                this.validateCampaignIdAndName();
            }
        )
    }

    findCampaignName( campaignId: number ): string {
        return "Shopee Malaysia";
    }

    validateCampaignIdAndName() {
        if ( !this.campaignId || !this.campaignName ) {
            this.errorMessage = 'Campaign does not exist!';
            this.isFailed = true;
        }
    }
}