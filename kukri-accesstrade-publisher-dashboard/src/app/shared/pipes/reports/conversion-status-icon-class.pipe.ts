import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { conversionStatus, conversionStatusIconClass } from '../../constants'

/**
 * Return icon class acorrding to conversion's status.
 */
@Pipe( { name: 'conversionStatusIconClass' })
@Injectable()
export class ConversionStatusIconClassPipe implements PipeTransform {

    transform( status: string ): string {
        switch ( status ) {
            case conversionStatus.approved:
                return conversionStatusIconClass.approved;
            case conversionStatus.pending:
                return conversionStatusIconClass.pending;
            case conversionStatus.rejected:
                return conversionStatusIconClass.rejected;
        }
    }
}