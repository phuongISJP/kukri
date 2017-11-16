import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaqComponent } from './faq.component';
import { BaseModule , PipesModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule
    ],
    declarations: [FaqComponent],
    exports: [FaqComponent]
})

export class FaqModule { }