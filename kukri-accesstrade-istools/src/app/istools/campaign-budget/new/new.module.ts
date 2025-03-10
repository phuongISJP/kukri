import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewComponent } from './new.component';
import { BaseModule, DirectivesModule, SingleSelectorModule } from '../../../shared';
import { FormsModule } from '@angular/forms';

@NgModule( {
    declarations: [NewComponent],
    exports: [NewComponent],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule,
        SingleSelectorModule,
        DirectivesModule
    ]
} )
export class NewModule {
}
