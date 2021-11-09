import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewComponent } from './new.component';
import { BaseModule } from "../../../shared/modules/base.module";
import { MultiSelectorModule } from '../../../shared/modules';
import { FormsModule } from "@angular/forms";

@NgModule( {
    declarations: [NewComponent],
    exports: [NewComponent],
    imports: [
        BaseModule,
        CommonModule,
        FormsModule,
        MultiSelectorModule
    ]
} )
export class NewModule {
}
