import { Component } from '@angular/core';

@Component( {
    templateUrl: 'conversion-field-mapping.component.html'
} )

export class ConversionFieldMappingComponent {
    private componentRef: { campaignId: any; campaignName: any; };

    protected get campaignId() {
        return this.componentRef && this.componentRef.campaignId;
    }

    protected get campaignName() {
        return this.componentRef && this.componentRef.campaignName;
    }

    onActivate( componentRef: { campaignId: any; campaignName: any; } ) {
        this.componentRef = componentRef;
    }
}
