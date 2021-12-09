import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { BaseModule } from "../../../shared/modules/base.module";
import { EditComponent } from "./edit.component";
import { EditTabComponent } from '../tabs/edit/edit-tab.component';
import { EditTabModule } from '../tabs/edit/edit-tab.module';

@NgModule( {
    declarations: [EditComponent],
    exports: [EditComponent],
    imports: [
        BaseModule,
        CommonModule,
        FormsModule,
        EditTabModule
    ],
    entryComponents: [
        EditTabComponent
    ]
} )
export class EditModule {
}
