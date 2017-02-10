import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { UpdatePostbackComponent } from './update-postback.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [UpdatePostbackComponent],
    exports: [UpdatePostbackComponent]
})

export class UpdatePostbackModule { }