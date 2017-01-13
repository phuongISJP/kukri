import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NewCampaignsComponent } from './new-campaigns.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [NewCampaignsComponent],
    exports: [NewCampaignsComponent]
})

export class NewCampaignsModule {
}
