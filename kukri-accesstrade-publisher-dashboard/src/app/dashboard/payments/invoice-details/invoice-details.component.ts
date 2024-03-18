import {
    AfterViewInit,
    Component,
    ElementRef,
    HostListener, OnInit,
    ViewChild
} from '@angular/core';
import { InvoiceDetail } from 'src/app/shared/models/payments/invoice-detail.model';
import { datePipeMonthFormat, } from '../../../shared';

@Component( {
    templateUrl: 'invoice-details.component.html',
    styleUrls: ['invoice-details.component.scss']
} )
export class InvoiceDetailsComponent implements AfterViewInit {
    @ViewChild( 'paymentDetailHeader', { static: false } ) paymentDetailHeader: ElementRef;
    invoiceDetail: InvoiceDetail;
    datePipeMonthFormat: string = datePipeMonthFormat;
    isMobile = false;
    tableDetailHeight: string;

    ngAfterViewInit() {
        if ( this.paymentDetailHeader ) {
            setTimeout( () => {
                this.updateHeight();
            }, 1000 );
        }
    }

    private updateHeight() {
        this.isMobile = window.innerWidth < 768;
        const headerHeight = this.paymentDetailHeader.nativeElement.offsetHeight;
        const deviceHeight = window.innerHeight;
        this.tableDetailHeight = '50vh';
        if ( this.isMobile ) {
            this.tableDetailHeight = `${deviceHeight - headerHeight - 88}px`;
        }
    }

    @HostListener( 'window:resize', ['$event'] )
    onResize( event: Event ) {
        this.updateHeight();
    }
}
