import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Checkbox } from '../../models'

/**
 * Filter checked checkboxes.
 */
@Pipe( { name: 'checkboxFilter' })
@Injectable()
export class CheckboxFilterPipe implements PipeTransform {
    transform( checkboxes: Checkbox[] ): Checkbox[] {

        return checkboxes.filter(
            ( checkbox: Checkbox ) => {
                return checkbox.value;
            }
        );
    }
}