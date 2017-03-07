import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { taxLayoutStatus, taxLayerStatusIconClass } from '../../constants'

/**
 * Return icon class acorrding to tax layer status.
 */
@Pipe( { name: 'taxLayerStatusIconClass' })
@Injectable()
export class TaxLayerStatusIconClassPipe implements PipeTransform {

    transform( status: string ): string {
        switch ( status ) {
            case taxLayoutStatus.approved:
                return taxLayerStatusIconClass.approved;
            case taxLayoutStatus.checking:
                return taxLayerStatusIconClass.checking;
            case taxLayoutStatus.rejected:
                return taxLayerStatusIconClass.rejected;
        }
    }
}