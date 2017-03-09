import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentsComponent } from './payments.component';
import { LoaderModule } from '../../shared/modules';
import { PaymentsService } from '../../shared/services';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [PaymentsComponent],
    exports: [PaymentsComponent],
    providers: [PaymentsService]
})

export class PaymentsModule { }