import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule } from '../../shared/modules';
import { TutorialBaseComponent } from "../components";


@NgModule( {
    imports: [
        BaseModule ,
        FormsModule
    ],
    declarations: [TutorialBaseComponent],
    exports: [TutorialBaseComponent]
})

export class TutorialBaseModule { }