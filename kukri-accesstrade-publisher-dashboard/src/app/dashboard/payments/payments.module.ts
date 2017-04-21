import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PaymentsComponent } from './payments.component';
import { LoaderModule, PipesModule, DateRangePickerModule } from '../../shared/modules';
import { NumberPipe } from '../../shared/pipes'
import { PaymentsService, MomentService, DateRangePickerService } from '../../shared/services';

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
    providers: [PaymentsService, NumberPipe, DateRangePickerService, MomentService]
})

export class PaymentsModule { }