import { Pipe, PipeTransform } from "@angular/core";

@Pipe( { name: 'keyValue', pure: true } )
export class KeyValuePipe implements PipeTransform {

    transform( object: any ): any {
        let array = [];
        for ( let key in object ) {
            if ( object.hasOwnProperty( key ) ) {
                array.push( { key: key, value: object[ key ] } );
            }
        }
        return array;
    }
}