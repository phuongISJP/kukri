import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { UpdateSubIdComponent } from './update-sub-id.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [UpdateSubIdComponent],
    exports: [UpdateSubIdComponent]
})

export class UpdateSubIdModule { }