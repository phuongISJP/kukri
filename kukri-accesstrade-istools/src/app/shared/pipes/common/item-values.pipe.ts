import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Item } from '../../models'

/**
 * Join values of an item array by separator.
 */
@Pipe({ name: 'itemValues' })
@Injectable()
export class ItemValuesPipe implements PipeTransform {

    transform(items: Item[], separator: string): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        }).join( separator );
    }

    transformName(items: Item[], separator: string): string {
        return items.map( function( item: Item ) {
            return item.name.toString();
        }).join( separator );
    }
}