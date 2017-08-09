import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { SingleSelectorModule, MultiSelectorModule, BaseModule  } from '../../../../shared/modules';
import { UpdateSiteComponent } from './update-site.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule,
        MultiSelectorModule,
    ],
    declarations: [UpdateSiteComponent],
    exports: [UpdateSiteComponent]
})

export class UpdateSiteModule { }