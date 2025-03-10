import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseModule, DirectivesModule, PipesModule } from "../../../shared";
import { ListComponent } from './list.component';
import { FormsModule } from '@angular/forms';

@NgModule( {
    declarations: [ ListComponent ],
    exports: [ ListComponent ],
    imports: [
        BaseModule,
        CommonModule,
        DirectivesModule,
        FormsModule,
        PipesModule
    ]
} )
export class ListModule {
}
