import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { BaseModule } from '../../../../shared/modules';

import { UpdateSubIdsComponent } from './update-sub-ids.component';
import { MatInputModule } from "@angular/material/input";
import { DirectivesModule } from "../../../../shared/modules/directives.module";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        ReactiveFormsModule,
        MatInputModule,
        DirectivesModule
    ],
    declarations: [UpdateSubIdsComponent],
    exports: [UpdateSubIdsComponent]
})

export class UpdateSubIdsModule { }