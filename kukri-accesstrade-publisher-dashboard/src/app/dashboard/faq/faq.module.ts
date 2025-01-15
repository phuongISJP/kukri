import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaqComponent } from './faq.component';
import { BaseModule , PipesModule } from '../../shared/modules';
import {CollapsibleGroupModule} from '../../shared/modules/collapsible-group.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        CollapsibleGroupModule
    ],
    declarations: [FaqComponent],
    exports: [FaqComponent]
})

export class FaqModule { }