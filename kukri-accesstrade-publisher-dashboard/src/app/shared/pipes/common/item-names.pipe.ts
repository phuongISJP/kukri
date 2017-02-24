import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Item } from '../../models'

/**
 * Join names of an item array by comma.
 */
@Pipe({ name: 'itemNames' })
@Injectable()
export class ItemNamesPipe implements PipeTransform {

    transform(items: Item[]): string {
        return items.map( function( item: Item ) {
            return item.name;
        }).join( ', ' );
    }
}