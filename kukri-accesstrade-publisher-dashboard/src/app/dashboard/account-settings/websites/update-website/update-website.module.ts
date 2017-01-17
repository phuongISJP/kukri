import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { UpdateWebsiteComponent } from './update-website.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [UpdateWebsiteComponent],
    exports: [UpdateWebsiteComponent]
})

export class UpdateWebsiteModule { }