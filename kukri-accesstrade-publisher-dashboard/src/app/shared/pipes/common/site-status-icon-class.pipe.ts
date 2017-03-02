import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { siteStatus, statusIconClass } from '../../constants'

/**
 * Return icon class acorrding to site status.
 */
@Pipe( { name: 'siteStatusIconClass' })
@Injectable()
export class SiteStatusIconClassPipe implements PipeTransform {

    transform( status: string ): string {
        switch ( status ) {
            case siteStatus.approved:
                return statusIconClass.approved;
            case siteStatus.reviewing:
                return statusIconClass.reviewing;
            case siteStatus.rejected:
                return statusIconClass.rejected;
        }
    }
}