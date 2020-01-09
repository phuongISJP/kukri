import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule } from '../../shared/modules';
import { TutorialContainingPageBaseComponent } from "./tutorial-containing-page-base.component";


@NgModule( {
    imports: [
        BaseModule ,
        FormsModule
    ],
    declarations: [TutorialContainingPageBaseComponent],
    exports: [TutorialContainingPageBaseComponent]
})

export class TutorialContainingPageBaseModule { }