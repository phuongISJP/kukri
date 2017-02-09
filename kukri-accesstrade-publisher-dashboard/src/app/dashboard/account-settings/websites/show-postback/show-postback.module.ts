import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ShowPostbackComponent } from './show-postback.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [ShowPostbackComponent],
    exports: [ShowPostbackComponent]
})

export class ShowPostbackModule { }