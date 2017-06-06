import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { BaseModule} from '../../../../shared/modules';

import { UpdatePasswordComponent } from './update-password.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule
    ],
    declarations: [UpdatePasswordComponent],
    exports: [UpdatePasswordComponent]
})

export class UpdatePasswordModule { }