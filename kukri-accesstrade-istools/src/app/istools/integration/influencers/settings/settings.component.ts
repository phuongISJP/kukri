import { Component } from "@angular/core";

@Component( {
    templateUrl: "settings.component.html"
} )

export class SettingsComponent {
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