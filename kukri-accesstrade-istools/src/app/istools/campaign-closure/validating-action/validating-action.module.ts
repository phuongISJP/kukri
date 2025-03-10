import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { BaseModule, DirectivesModule, PipesModule } from '../../../shared';
import { ValidatingActionComponent } from './validating-action.component';

@NgModule( {
    imports: [BaseModule,
        CommonModule,
        PipesModule, MatDialogModule,
        TranslateModule.forRoot(), DirectivesModule, FormsModule],
    declarations: [ValidatingActionComponent],
    exports: [ValidatingActionComponent]
} )
export class ValidatingActionModule {
}
