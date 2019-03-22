import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QuillEditorModule } from 'ngx-quill-editor';
import { RouterModule } from '@angular/router';

import { EditComponent } from './edit.component';

@NgModule( {
    imports: [
        FormsModule,
        CommonModule,
        QuillEditorModule,
        RouterModule
    ],
    declarations: [EditComponent],
    exports: [EditComponent]
})

export class EditModule { }