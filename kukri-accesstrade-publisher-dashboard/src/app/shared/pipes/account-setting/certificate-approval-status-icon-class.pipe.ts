import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { CertificateApprovalStatus, CertificateApprovalStatusIconClass } from '../../constants'

/**
 * Return icon class acorrding to tax layer status.
 */
@Pipe( { name: 'certificateApprovalStatusIconClass' })
@Injectable()
export class CertificateApprovalStatusIconClassPipe implements PipeTransform {

    transform( status: string ): string {
        switch ( status ) {
            case CertificateApprovalStatus.approved:
                return CertificateApprovalStatusIconClass.approved;
            case CertificateApprovalStatus.checking:
                return CertificateApprovalStatusIconClass.checking;
            case CertificateApprovalStatus.rejected:
                return CertificateApprovalStatusIconClass.rejected;
        }
    }
}