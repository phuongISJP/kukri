import { Component } from '@angular/core';

@Component( {
    templateUrl: 'settings.component.html'
} )

export class SettingsComponent {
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
