import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { SingleSelectorModule, MultiSelectorModule, BaseModule, PipesModule } from '../../../../shared/modules';
import { UpdatePostbackDialogComponent } from './update-postback-dialog.component';
import { MatTabsModule } from "@angular/material/tabs";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatInputModule } from "@angular/material/input";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatRadioModule } from "@angular/material/radio";
import { DirectivesModule } from "../../../../shared/modules/directives.module";
import { NgxLoadingModule } from "ngx-loading";
import { MatDialogModule } from "@angular/material/dialog";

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
        DirectivesModule,
        NgxLoadingModule,
        MatDialogModule
    ],
    declarations: [UpdatePostbackDialogComponent],
    exports: [UpdatePostbackDialogComponent],
    entryComponents: [UpdatePostbackDialogComponent]
})

export class UpdatePostbackDialogModule { }
