import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TopComponent } from './top.component';


@NgModule({
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [TopComponent],
    exports: [TopComponent]
})

export class TopModule { }