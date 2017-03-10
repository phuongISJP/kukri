import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Item } from '../../models'

/**
 * Join names of an item array by separator.
 */
@Pipe({ name: 'itemNames' })
@Injectable()
export class ItemNamesPipe implements PipeTransform {

    transform(items: Item[], separator: string): string {
        return items.map( function( item: Item ) {
            return item.name;
        }).join( separator );
    }
}