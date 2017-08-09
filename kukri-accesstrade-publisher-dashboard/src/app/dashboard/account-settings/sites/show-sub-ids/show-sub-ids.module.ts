import { NgModule } from '@angular/core';
import { BaseModule } from '../../../../shared/modules';
import { ShowSubIdsComponent } from './show-sub-ids.component';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [ShowSubIdsComponent],
    exports: [ShowSubIdsComponent]
})

export class ShowSubIdsModule { }