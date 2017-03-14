import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClipModule } from 'ng2-clip';
import { LoaderModule } from '../../../../../shared/modules';

import { ListTextLinksComponent } from './list-text-links.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        ClipModule,
        LoaderModule
    ],
    declarations: [ListTextLinksComponent],
    exports: [ListTextLinksComponent]
})

export class ListTextLinksModule { }