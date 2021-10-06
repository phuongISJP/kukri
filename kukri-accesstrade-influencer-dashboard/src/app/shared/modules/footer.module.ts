import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FooterComponent } from '../components';

@NgModule( {
    imports: [RouterModule, TranslateModule],
    declarations: [FooterComponent],
    exports: [FooterComponent]
})

export class FooterModule { }