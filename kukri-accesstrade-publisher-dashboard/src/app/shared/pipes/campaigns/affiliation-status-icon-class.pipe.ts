import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { affiliationStatus, affiliationStatusIconClass } from '../../constants'

/**
 * Return icon class acorrding to affiliation status.
 */
@Pipe( { name: 'affiliationStatusIconClass' })
@Injectable()
export class AffiliationStatusIconClassPipe implements PipeTransform {

    transform( status: string ): string {
        switch ( status ) {
            case affiliationStatus.approved:
                return affiliationStatusIconClass.approved;
            case affiliationStatus.applying:
                return affiliationStatusIconClass.applying;
            case affiliationStatus.rejected:
                return affiliationStatusIconClass.rejected;
            case affiliationStatus.canceled:
                return affiliationStatusIconClass.canceled;
            case affiliationStatus.unaffiliated:
                return affiliationStatusIconClass.unaffiliated;
        }
    }
}