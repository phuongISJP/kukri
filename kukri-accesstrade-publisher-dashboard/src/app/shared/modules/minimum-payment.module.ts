import { NgModule } from '@angular/core';
import { MinimumPaymentComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { PipesModule } from "./pipes.module";
import { DirectivesModule } from "./directives.module";
import { CommonModule } from "@angular/common";

@NgModule( {
    declarations: [MinimumPaymentComponent],
    imports: [
        TranslateModule.forRoot(),
        PipesModule,
        DirectivesModule,
        CommonModule
    ],
    exports: [MinimumPaymentComponent]
} )

export class MinimumPaymentModule {
}
