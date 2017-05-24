import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PaymentsComponent } from './payments.component';
import { LoaderModule, PipesModule, DateRangePickerModule } from '../../shared/modules';
import { PaymentsService, MomentService, DateRangePickerService } from '../../shared/services';
import { ThousandsSeparatorPipe } from '../../shared/pipes';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule,
        FormsModule,
        PipesModule,
        DateRangePickerModule
    ],
    declarations: [PaymentsComponent],
    exports: [PaymentsComponent],
    providers: [PaymentsService, ThousandsSeparatorPipe]
})

export class PaymentsModule { }