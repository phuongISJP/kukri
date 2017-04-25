import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { PaymentStatus, PaymentStatusIconClass } from '../../constants'

/**
 * Return icon class acorrding to payment status.
 */
@Pipe( { name: 'paymentStatusIconClass' })
@Injectable()
export class PaymentStatusIconClassPipe implements PipeTransform {

    transform( status: string ): string {
        switch ( status ) {
            case PaymentStatus.underProcess:
                return PaymentStatusIconClass.underProcess;
            case PaymentStatus.paid:
                return PaymentStatusIconClass.paid;
            case PaymentStatus.problemReported:
                return PaymentStatusIconClass.problemReported;
            case PaymentStatus.confirmed:
                return PaymentStatusIconClass.confirmed;
        }
    }
}