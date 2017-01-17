import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ShowSubIdComponent } from './show-sub-id.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [ShowSubIdComponent],
    exports: [ShowSubIdComponent]
})

export class ShowSubIdModule { }