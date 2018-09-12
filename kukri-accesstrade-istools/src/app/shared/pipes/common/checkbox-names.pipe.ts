import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Checkbox } from '../../models'

/**
 * Join names of checked checkboxes in a checkbox array.
 */
@Pipe({ name: 'checkboxNames' })
@Injectable()
export class CheckboxNamesPipe implements PipeTransform {
    
    transform(checkboxes: Checkbox[], separator: string): string {
        return checkboxes.map( function( checkbox: Checkbox ) {
            if (checkbox.value) {
                return checkbox.name;
            }
        }).join( separator );
    }
}