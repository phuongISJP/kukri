import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ShowPostBackComponent } from './show-post-back.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [ShowPostBackComponent],
    exports: [ShowPostBackComponent]
})

export class ShowPostBackModule { }