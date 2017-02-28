import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CampaignAdvancedSearchComponent } from './campaign-advanced-search.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule],
    declarations: [CampaignAdvancedSearchComponent],
    exports: [CampaignAdvancedSearchComponent]
})

export class CampaignAdvancedSearchModule {
}
