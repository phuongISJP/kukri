import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import { BaseModule } from '../../../shared/modules';
import { JoinUsComponent } from './join-us.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule
    ],
    providers: [],
    declarations: [JoinUsComponent],
    exports: [JoinUsComponent]
})

export class JoinUsModule { }