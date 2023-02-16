import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Item } from '../../models';


/**
 * Join names of an item array by a separator.
 */
@Pipe( { name: 'itemNames' })
@Injectable()
export class ItemNamesPipe implements PipeTransform {

    transform( items: Item<any>[], separator: string = ', ' ): string {
        if ( !items ) {
            return '';
        }

        return items.map( function( item: Item<any> ) {
            return item.name;
        }).join( separator );
    }
}