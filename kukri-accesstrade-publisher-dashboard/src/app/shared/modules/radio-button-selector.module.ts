import { NgModule } from '@angular/core';
import { RadioButtonSelectorComponent } from '../components';
import { ItemTagsModule } from './item-tags.module';
import { FormsModule } from '@angular/forms';
import { BaseModule } from './index';
import { MatRadioModule } from '@angular/material/radio';

@NgModule( {
    declarations: [RadioButtonSelectorComponent],
    imports: [
        BaseModule,
        ItemTagsModule,
        MatRadioModule,
        FormsModule
    ],
    exports: [RadioButtonSelectorComponent],
} )
export class RadioButtonSelectorModule {
}
