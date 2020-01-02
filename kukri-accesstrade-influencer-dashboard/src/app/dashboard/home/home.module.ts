import { NgModule } from '@angular/core';
import { HomeComponent } from './home.component';
import { BaseModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule
    ],
    declarations: [HomeComponent],
    exports: [HomeComponent]
})

export class HomeModule { }