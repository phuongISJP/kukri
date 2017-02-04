import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../shared/modules';

import { ShowWebsiteComponent } from './show-website.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ShowWebsiteComponent],
    exports: [ShowWebsiteComponent]
})

export class ShowWebsiteModule { }