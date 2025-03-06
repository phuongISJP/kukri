import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseModule, DirectivesModule, SingleSelectorModule } from '../../../shared';
import { EditComponent } from './edit.component';

@NgModule( {
    declarations: [EditComponent],
    exports: [EditComponent],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule,
        DirectivesModule,
        SingleSelectorModule
    ]
} )
export class EditModule {
}
