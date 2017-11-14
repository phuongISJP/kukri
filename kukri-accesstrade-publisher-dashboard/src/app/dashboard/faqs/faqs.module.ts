import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaqsComponent } from './faqs.component';
import { BaseModule , PipesModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule
    ],
    declarations: [FaqsComponent],
    exports: [FaqsComponent]
})

export class FaqsModule { }