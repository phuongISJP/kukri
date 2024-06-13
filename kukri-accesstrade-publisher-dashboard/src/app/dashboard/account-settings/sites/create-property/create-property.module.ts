import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { BaseModule } from '../../../../shared/modules';
import { SingleSelectorModule, MultiSelectorModule, LoaderModule } from '../../../../shared/modules';
import { CreatePropertyComponent } from './create-property.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule,
        MultiSelectorModule
    ],
    declarations: [CreatePropertyComponent],
    exports: [CreatePropertyComponent]
})

export class CreatePropertyModule { }