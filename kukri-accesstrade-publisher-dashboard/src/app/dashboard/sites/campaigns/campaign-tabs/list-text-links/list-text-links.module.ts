import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule  } from '../../../../../shared/modules';

import { ListTextLinksComponent } from './list-text-links.component';

@NgModule( {
    imports: [
        BaseModule ,
        ClipModule,
    ],
    declarations: [ListTextLinksComponent],
    exports: [ListTextLinksComponent]
})

export class ListTextLinksModule { }