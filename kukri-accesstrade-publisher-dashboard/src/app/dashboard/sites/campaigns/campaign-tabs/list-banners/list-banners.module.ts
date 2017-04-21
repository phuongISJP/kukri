import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClipModule } from 'ng2-clip';
import { LoaderModule } from '../../../../../shared/modules';

import { ListBannersComponent } from './list-banners.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        ClipModule,
        LoaderModule
    ],
    declarations: [ListBannersComponent],
    exports: [ListBannersComponent]
})

export class ListBannersModule { }