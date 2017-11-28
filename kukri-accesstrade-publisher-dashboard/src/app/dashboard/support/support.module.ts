import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SupportComponent } from './support.component';
import { BaseModule } from '../../shared/modules';


@NgModule( {
    imports: [
        BaseModule ,
        FormsModule
    ],
    declarations: [SupportComponent],
    exports: [SupportComponent],
    
})

export class SupportModule { }