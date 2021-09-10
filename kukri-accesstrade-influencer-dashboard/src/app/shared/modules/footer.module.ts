import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../components';

@NgModule( {
    imports: [RouterModule],
    declarations: [FooterComponent],
    exports: [FooterComponent]
})

export class FooterModule { }