import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from "@angular/router";
import {
    BaseModule
} from '../../../shared/modules';
import { AddProductFeedComponent } from './add-product-feed.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule],
    declarations: [AddProductFeedComponent],
    exports: [AddProductFeedComponent, RouterModule]
})
export class AddProductFeedModule { }