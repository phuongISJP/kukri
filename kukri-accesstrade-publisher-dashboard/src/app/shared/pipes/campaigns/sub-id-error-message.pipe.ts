import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { SubIdErrorMessage } from '../../models';
/**
 * Show sub id error messages.
 */
@Pipe( {
    name: 'displayCustomCreativeError'
})
@Injectable()
export class SubIdErrorMessagesPipe implements PipeTransform {
    transform( message: SubIdErrorMessage ): string {
        if (!message) {
        	return '';
        }
        const label = message.label ? ` ${message.label} >`: '';
        return `${message.tabName} > ${label} ${message.message}`;
    }
}