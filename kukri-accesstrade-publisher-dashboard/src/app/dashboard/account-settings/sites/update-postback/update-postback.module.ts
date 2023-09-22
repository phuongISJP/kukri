import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { SingleSelectorModule, MultiSelectorModule, BaseModule, PipesModule } from '../../../../shared/modules';
import { UpdatePostbackComponent } from './update-postback.component';
import { MatTabsModule } from "@angular/material/tabs";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatInputModule } from "@angular/material/input";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatRadioModule } from "@angular/material/radio";
import { DirectivesModule } from "../../../../shared/modules/directives.module";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule,
        MultiSelectorModule,
        PipesModule,
        MatTabsModule,
        ReactiveFormsModule,
        MatTooltipModule,
        MatInputModule,
        MatCheckboxModule,
        MatRadioModule,
        DirectivesModule
    ],
    declarations: [UpdatePostbackComponent],
    exports: [UpdatePostbackComponent]
})

export class UpdatePostbackModule { }