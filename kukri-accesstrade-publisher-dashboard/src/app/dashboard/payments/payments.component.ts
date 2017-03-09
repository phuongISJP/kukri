import { Component } from '@angular/core';

import { PaymentsService } from '../../shared/services'
import { Payment } from '../../shared/models';

@Component( {
    templateUrl: 'payments.component.html'
})

export class PaymentsComponent {
    isLoading: boolean = true;
    payments: Payment[];
    
    constructor(private paymentsService: PaymentsService) {}
    
    ngOnInit() {
        this.isLoading = false;
        this.paymentsService.getPayments("2016-01", "2016-10").subscribe(
            (payments:Payment[]) => {
                this.payments = payments;
            },
            error => {
                
            }
        )
    }
    
    
}