import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { UpdatePostBackComponent } from './update-post-back.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [UpdatePostBackComponent],
    exports: [UpdatePostBackComponent]
})

export class UpdatePostBackModule { }