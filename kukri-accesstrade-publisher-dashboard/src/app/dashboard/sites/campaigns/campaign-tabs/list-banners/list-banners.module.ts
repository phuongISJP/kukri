import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClipModule } from 'ng2-clip';
import { BaseModule  } from '../../../../../shared/modules';

import { ListBannersComponent } from './list-banners.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        ClipModule,
    ],
    declarations: [ListBannersComponent],
    exports: [ListBannersComponent]
})

export class ListBannersModule { }