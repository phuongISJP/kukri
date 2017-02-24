import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RejectedCampaignsComponent } from './rejected-campaigns.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [RejectedCampaignsComponent],
    exports: [RejectedCampaignsComponent]
})

export class RejectedCampaignsModule {
}
