import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppliedCampaignsComponent } from './applied-campaigns.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [AppliedCampaignsComponent],
    exports: [AppliedCampaignsComponent]
})

export class AppliedCampaignsModule {
}
