import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule } from './base.module';
import { TutorialBaseComponent } from "../components/tutorial/tutorial-base.component";

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule
    ],
    declarations: [TutorialBaseComponent],
    exports: [TutorialBaseComponent]
})

export class TutorialBaseModule { }
