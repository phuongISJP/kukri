import {
    AfterViewInit,
    Component,
    ElementRef,
    HostListener,
    Inject,
    ViewChild
} from '@angular/core';
import { PaymentInProcessState, PaymentProcessSummary } from '../../../shared';
import * as moment from 'moment';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
    templateUrl: 'process-stage-details.component.html',
    styleUrls: ['process-stage-details.component.scss']
})
export class ProcessStageComponent implements AfterViewInit {
    @ViewChild('paymentProcessHeader', {static: true}) paymentProcessHeader: ElementRef;
    paymentProcessSummary: PaymentProcessSummary;
    paymentInProcess: PaymentInProcessState;
    title = 'Reward Pending for Approval';
    isMobile = false;
    tableDetailHeight: string;

    ngAfterViewInit() {
        if (this.paymentProcessHeader) {
            setTimeout(() => {
            this.updateHeight();
            }, 1000);
        }
    }

    convertMonth(month: number, year: number): string {
        const monthString = `${month}-${year}`;
        moment(monthString, 'M-YYYY').format('MMM YYYY');
        return moment(monthString, 'M-YYYY').format('MMM YYYY');
    }

    private updateHeight() {
        this.isMobile = window.innerWidth < 768;
        const headerHeight = this.paymentProcessHeader.nativeElement.offsetHeight;
        const deviceHeight = window.innerHeight;
        this.tableDetailHeight = '50vh';
        if ( this.isMobile ) {
            this.tableDetailHeight = `${deviceHeight - headerHeight - 88}px`;
            if ( this.paymentInProcess ) {
                this.tableDetailHeight = `${deviceHeight - headerHeight - 140}px`;
            }
        }
    }

    @HostListener('window:resize', ['$event'])
    onResize(event: Event) {
        this.updateHeight();
    }
}
