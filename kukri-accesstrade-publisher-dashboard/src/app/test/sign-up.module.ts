import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { QuillEditorModule } from 'ngx-quill-editor';

import { BaseModule } from '../shared/modules';
import { TestComponent } from './sign-up.component';


@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        QuillEditorModule
    ],
    providers: [],
    declarations: [TestComponent],
    exports: [TestComponent]
})

export class TestModule { }