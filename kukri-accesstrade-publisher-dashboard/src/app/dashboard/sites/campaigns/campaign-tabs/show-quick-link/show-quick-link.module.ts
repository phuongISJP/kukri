import { NgModule } from '@angular/core';
import { BaseModule  } from '../../../../../shared/modules';
import { ClipModule } from 'ng2-clip';

import { ShowQuickLinkComponent } from './show-quick-link.component';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule
    ],
    declarations: [ShowQuickLinkComponent],
    exports: [ShowQuickLinkComponent]
})

export class ShowQuickLinkModule { }