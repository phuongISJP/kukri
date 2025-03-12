import { NgModule } from '@angular/core';
import { AboutUsComponent } from './about-us.component';
import { BaseModule } from '../../shared/modules';
import {TranslateModule} from "@ngx-translate/core";

@NgModule( {
    imports: [
        BaseModule,
        TranslateModule.forRoot()
    ],
    declarations: [AboutUsComponent],
    exports: [AboutUsComponent]
})

export class AboutUsModule { }
