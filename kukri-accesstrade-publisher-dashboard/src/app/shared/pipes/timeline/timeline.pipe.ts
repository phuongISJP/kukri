import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'timelineTransform'
})
export class TimelineTransformPipe implements PipeTransform {

    transform( date: Date | string ): string {
        const now = new Date();
        const eventDate = new Date( date );
        const diffMs = now.getTime() - eventDate.getTime();
        const diffSeconds = Math.floor( diffMs / 1000 );
        const diffMinutes = Math.floor( diffSeconds / 60 );
        const diffHours = Math.floor( diffMinutes / 60 );
        const diffDays = Math.floor( diffHours / 24 );

        if ( diffMinutes < 60 ) {
            return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
        } else if ( diffHours < 24 ) {
            return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        } else if ( diffDays === 1 ) {
            return `yesterday`;
        } else if ( diffDays < 7 ) {
            return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
        } else if ( diffDays < 15 ) {
            const weeks = Math.floor( diffDays / 7 );
            return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
        } else {
            return eventDate.toLocaleDateString( 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            } );
        }
    }
}
