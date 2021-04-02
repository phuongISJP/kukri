import { Pipe, PipeTransform, Injectable } from '@angular/core';

/**
 *  Decode the string pipe
 */
@Pipe( { name: 'decodeString' })
@Injectable()
export class DecodeStringPipe implements PipeTransform {

    transform( encodeString: string ): string {
        if (!encodeString) {
        	return '';
        }
        try {
            return decodeURIComponent(encodeString);
        } catch (error) {
            console.error( 'Error occurs while decode string : ' + error );
        }
        return encodeString;
    }
}