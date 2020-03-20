import { Payment } from '../../shared/models';
import { MomentService } from '../../shared/services';
import { PaymentsService } from '../../shared/services/payments';
import { localStorageName } from '../../shared/constants';
export class BaseReportComponent{

    constructor( protected momentService: MomentService, protected paymentsService: PaymentsService ) {
    }
    isNoReport: boolean = true;
    fromMonth: string = "";
    toMonth: string = "";
    invoiceNumber: string = "";
    reportLastestNumber: number = -4;
    payments: Payment[];
//    contryCode = localStorage.getItem( localStorageName.countryCode );
    contryCode = 'ID';
    
    loadReportItems( isLastest: boolean): void {
        this.paymentsService.getPayments( this.fromMonth, this.toMonth, this.invoiceNumber ).subscribe(
            (reports: Payment[] )=> {
                this.payments = reports.filter( item => {
                    if ( item.status != 'UNPAID' ) {
                        return item;
                    }
                });
                if (isLastest) {
                    this.payments = this.payments.slice(this.reportLastestNumber);
                }
            },
            error => {
                this.payments = [];
            });
    }

    initTimeConditions( timeChange: number ): void {
        this.fromMonth = this.momentService.formatMonth( this.momentService.getMomentStartDateOfLatestYears( timeChange ) );
        if ( timeChange === 0 ) {
            this.toMonth = this.momentService.getMonthToday();
        } else {
            this.toMonth = this.momentService.formatMonth( this.momentService.getMomentEndDateOfLatestYears( timeChange ) );
        }
    }
}
