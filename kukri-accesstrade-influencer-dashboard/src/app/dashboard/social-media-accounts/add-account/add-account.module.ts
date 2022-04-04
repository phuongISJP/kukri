import { NgModule } from '@angular/core';
import { BaseModule } from "../../../shared/modules/base.module";
import { FormsModule } from "@angular/forms";
import { AddAccountComponent } from './add-account.component';
import { AlertModule, MultiCheckboxModule } from 'src/app/shared/modules';

@NgModule( {
    declarations: [AddAccountComponent],
    exports: [AddAccountComponent],
    imports: [
        BaseModule,
        FormsModule,
        MultiCheckboxModule,
        AlertModule
    ]
} )
export class AddAccountModule {
}
