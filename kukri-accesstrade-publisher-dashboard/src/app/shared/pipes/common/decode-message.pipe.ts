import { Pipe, PipeTransform, Injectable } from '@angular/core';

/**
 *  Decode the messsage pipe
 */
@Pipe( { name: 'decodeMessage' })
@Injectable()
export class DecodeMessagePipe implements PipeTransform {

    transform( encodeMessage: string ): string {
        if (!encodeMessage) {
        	return '';
        }
        return decodeURIComponent(encodeMessage);
    }
}