import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { QuillEditorModule } from '../../../shared';

import { EditComponent } from './edit.component';
import { BaseModule } from "../../../shared/modules";

@NgModule( {
    imports: [
        FormsModule,
        BaseModule,
        CommonModule,
        QuillEditorModule,
        RouterModule
    ],
    declarations: [EditComponent],
    exports: [EditComponent]
})

export class EditModule { }