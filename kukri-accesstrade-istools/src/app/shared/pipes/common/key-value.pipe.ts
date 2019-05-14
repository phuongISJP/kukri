import { Pipe, PipeTransform } from "@angular/core";

@Pipe( { name: 'keyValue', pure: true } )
export class KeyValuePipe implements PipeTransform {

    transform( object: any ): any {
        let array = [];
        Object.keys( object ).map( key => {
            array.push( { key: key, value: object[ key ] } );
        } );
        return array;
    }
}