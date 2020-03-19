import { Observable } from "rxjs";
import { Payment } from '../../shared/models';
import { MomentService } from '../../shared/services';
export class BaseReportComponent{

    constructor( protected momentService: MomentService) {
    }
    isNoReport: boolean = true;
    fromMonth: string = "2014-03";
    toMonth: string = "2015-04";
    invoiceNumber: string = "";
    payments: Payment[];
    
    loadReportItems( reportDetail: Observable<Payment[]>, isLastest: boolean): void {
        reportDetail.subscribe(
            (reports: Payment[] )=> {
                this.payments = reports.filter( item => {
                    if ( item.status != 'UNPAID' ) {
                        return item;
                    }
                });
                if (isLastest) {
                    this.payments = this.payments.slice(-4);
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
