import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule  } from '../../../../../shared/modules';

import { ListBannersComponent } from './list-banners.component';

@NgModule( {
    imports: [
        BaseModule ,
        ClipModule,
    ],
    declarations: [ListBannersComponent],
    exports: [ListBannersComponent]
})

export class ListBannersModule { }