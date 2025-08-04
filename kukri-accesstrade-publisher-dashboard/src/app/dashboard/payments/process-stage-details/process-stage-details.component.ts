import {
    AfterViewInit,
    Component,
    ElementRef,
    HostListener,
    ViewChild
} from '@angular/core';
import { PaymentInProcessState, PaymentProcessSummary } from '../../../shared';
import * as moment from 'moment';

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

    convertMonth(rewardMonth: string): string {
        return moment(rewardMonth, 'YYYY-MM').format('MMM YYYY');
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
