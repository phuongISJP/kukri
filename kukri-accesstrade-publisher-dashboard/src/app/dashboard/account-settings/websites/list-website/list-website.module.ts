import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ListWebsiteComponent } from './list-website.component';


@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [ListWebsiteComponent],
    exports: [ListWebsiteComponent]
})

export class ListWebsiteModule { }