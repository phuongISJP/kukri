import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from "@angular/router";
import {
    BaseModule
} from '../../../shared/modules';
import { CampaignService, CreativeService } from '../../../shared/services';
import { ProductFeedListComponent } from './product-feed-list.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule],
    providers: [CampaignService, CreativeService],
    declarations: [ProductFeedListComponent],
    exports: [ProductFeedListComponent, RouterModule]
})
export class ProductFeedListModule { }