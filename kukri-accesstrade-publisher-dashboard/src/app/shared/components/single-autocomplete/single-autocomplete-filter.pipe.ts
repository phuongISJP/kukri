import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Item } from '../../models'

/**
 * Filter items by a keyword.
 */
@Pipe( { name: 'singleAutocompleteFilter' })
@Injectable()
export class SingleAutocompleteFilterPipe implements PipeTransform {
    transform( items: Item[], keyword: string ): Item[] {

        if ( items && keyword && keyword.length > 0 ) {
            return items.filter(
                ( item: Item ) => {
                    return item.name.toLowerCase().indexOf( keyword.toLowerCase() ) !== -1;
                }
            );
        }

        return items;
    }
}