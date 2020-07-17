import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "../../common";
import { PaymentMassUpdateConditions, PaymentMassUpdate } from '../../../models';

/**
 * Created by TINH NT.
 */
@Injectable()
export class PaymentMassUpdateService {
    constructor( private apiService: ApiService ) { }

    /**
     * Update payment mass update via Gurkha API
     * @returns {Observable<boolean>}
     */
    updatePayment( conditions: PaymentMassUpdateConditions): Observable<boolean> {
        const paymentMassUpdate = this.createPaymnetMassUpdate( conditions );
        return this.apiService.putDataAndExtractResult( '/v1/staff/conversion/payment-mass-update', paymentMassUpdate );
    }

    createPaymnetMassUpdate( conditions: PaymentMassUpdateConditions ): PaymentMassUpdate {
        return new PaymentMassUpdate( conditions.countryCode, conditions.selectedPaidDate, conditions.ids.split( "\n" ) );
    }
}