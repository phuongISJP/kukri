import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { BaseModule } from '../../../../../shared/modules';

import { UpdatePasswordDialogComponent } from './update-password-dialog.component';
import { MatDialogModule } from '@angular/material';
import { DirectivesModule } from '../../../../../shared/modules/directives.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        MatDialogModule,
        DirectivesModule
    ],
    declarations: [UpdatePasswordDialogComponent],
    exports: [UpdatePasswordDialogComponent],
    entryComponents: [UpdatePasswordDialogComponent]
})

export class UpdatePasswordDialogModule { }
