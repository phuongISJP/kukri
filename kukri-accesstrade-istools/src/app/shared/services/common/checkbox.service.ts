import { Injectable } from '@angular/core';
import { Checkbox } from '../../models';

@Injectable()
export class CheckboxService {

    constructor() { }

    /**
     * Init a checkbox array.
     * @return {Checkbox[]} A checkbox array.
     */
    initCheckboxes( array: string[] ): Checkbox[] {
        let checkboxes: Checkbox[] = [];

        for ( let i: number = 0; i < array.length; i++ ) {
            checkboxes.push( new Checkbox( array[i], false ) );
        }

        return checkboxes;
    }

    /**
     * Init a checkbox array with all items checked.
     * @return {Checkbox[]} A checkbox array.
     */
    initCheckboxesAllChecked( array: string[] ): Checkbox[] {
        let checkboxes: Checkbox[] = [];

        for ( let i: number = 0; i < array.length; i++ ) {
            checkboxes.push( new Checkbox( array[i], true ) );
        }

        return checkboxes;
    }
}

