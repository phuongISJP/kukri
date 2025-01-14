import { NgModule } from '@angular/core';
import { BaseModule } from '../../../../shared/modules';
import { ShowPostbackComponent } from './show-postback.component';
import { AtNoticeModule } from "../../../../shared/modules/at-notice.module";
import { DirectivesModule } from "../../../../shared/modules/directives.module";

@NgModule( {
    imports: [
        BaseModule,
        AtNoticeModule,
        DirectivesModule
    ],
    declarations: [ShowPostbackComponent],
    exports: [ShowPostbackComponent]
})

export class ShowPostbackModule { }
