import { NgModule } from '@angular/core';
import { BaseModule } from "../../../../shared/modules/base.module";

import { DetailsTabComponent } from "./details-tab.component";

@NgModule( {
    imports: [ BaseModule ],
    declarations: [ DetailsTabComponent ],
    exports: [ DetailsTabComponent ]
} )
export class DetailsTabModule { }
