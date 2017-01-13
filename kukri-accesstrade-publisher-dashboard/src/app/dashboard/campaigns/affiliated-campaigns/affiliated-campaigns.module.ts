import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AffiliatedCampaignsComponent } from './affiliated-campaigns.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [AffiliatedCampaignsComponent],
    exports: [AffiliatedCampaignsComponent]
})

export class AffiliatedCampaignsModule {
}
