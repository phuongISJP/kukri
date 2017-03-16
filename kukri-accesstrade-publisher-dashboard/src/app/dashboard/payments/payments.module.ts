import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PaymentsComponent } from './payments.component';
import { LoaderModule, PipesModule } from '../../shared/modules';
import { NumberPipe } from '../../shared/pipes'
import { PaymentsService } from '../../shared/services';
import { DatepickerModule } from 'ng2-bootstrap/datepicker'
import { ConfirmationPopoverModule } from 'angular-confirmation-popover';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule,
        FormsModule,
        PipesModule,
        DatepickerModule.forRoot(),
        ConfirmationPopoverModule.forRoot({
            confirmButtonType: 'success',
            confirmText:'Yes',
            cancelButtonType: 'danger',
            cancelText: 'No',
            placement: 'left'
        }),
        
    ],
    declarations: [PaymentsComponent],
    exports: [PaymentsComponent],
    providers: [PaymentsService, NumberPipe]
})

export class PaymentsModule { }