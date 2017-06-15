import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { SingleSelectorModule, MultiSelectorModule, BaseModule } from '../../../../shared/modules';
import { UpdatePostbackComponent } from './update-postback.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule,
        MultiSelectorModule,
    ],
    declarations: [UpdatePostbackComponent],
    exports: [UpdatePostbackComponent]
})

export class UpdatePostbackModule { }