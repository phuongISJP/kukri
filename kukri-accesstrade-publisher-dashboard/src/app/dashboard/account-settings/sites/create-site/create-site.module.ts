import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { BaseModule } from '../../../../shared/modules';
import { SingleSelectorModule, MultiSelectorModule, LoaderModule } from '../../../../shared/modules';
import { CreateSiteComponent } from './create-site.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule, 
        MultiSelectorModule
    ],
    declarations: [CreateSiteComponent],
    exports: [CreateSiteComponent]
})

export class CreateSiteModule { }