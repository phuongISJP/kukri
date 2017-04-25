import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ShowSubIdsComponent } from './show-sub-ids.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [ShowSubIdsComponent],
    exports: [ShowSubIdsComponent]
})

export class ShowSubIdsModule { }