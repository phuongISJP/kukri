import { Component } from "@angular/core";

@Component( {
    templateUrl: "conversion-field-mapping.component.html"
} )

export class ConversionFieldMappingComponent {
    private componentRef;

    private get campaignId() {
        return this.componentRef && this.componentRef.campaignId;
    }

    private get campaignName() {
        return this.componentRef && this.componentRef.campaignName;
    }

    onActivate( componentRef ) {
        this.componentRef = componentRef;
    }
}