import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CreateWebsiteComponent } from './create-website.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [CreateWebsiteComponent],
    exports: [CreateWebsiteComponent]
})

export class CreateWebsiteModule { }