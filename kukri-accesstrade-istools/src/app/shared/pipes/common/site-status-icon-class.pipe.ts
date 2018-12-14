import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { siteStatus, siteStatusIconClass } from '../../constants'

/**
 * Return icon class acorrding to site status.
 */
@Pipe( { name: 'siteStatusIconClass' })
@Injectable()
export class SiteStatusIconClassPipe implements PipeTransform {

    transform( status: string ): string {
        switch ( status ) {
            case siteStatus.approved:
                return siteStatusIconClass.approved;
            case siteStatus.reviewing:
                return siteStatusIconClass.reviewing;
            case siteStatus.rejected:
                return siteStatusIconClass.rejected;
            case siteStatus.deleted:
                return siteStatusIconClass.deleted;
        }
    }
}