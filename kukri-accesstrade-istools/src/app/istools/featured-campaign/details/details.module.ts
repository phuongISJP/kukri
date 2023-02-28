import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from "./details.component";
import { BaseModule } from "../../../shared/modules/base.module";
import { FormsModule } from "@angular/forms";
import { DetailsTabComponent } from '../tabs/details/details-tab.component';
import { DetailsTabModule } from '../tabs/details/details-tab.module';

@NgModule( {
    declarations: [DetailsComponent],
    exports: [DetailsComponent],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule,
        DetailsTabModule
    ],
    entryComponents: [
        DetailsTabComponent
    ]
} )
export class DetailsModule {
}
