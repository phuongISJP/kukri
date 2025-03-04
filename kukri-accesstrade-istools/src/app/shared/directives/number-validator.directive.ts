import {Directive} from '@angular/core';
import {UntypedFormControl, NG_VALIDATORS, Validator} from '@angular/forms';

@Directive({
    selector: '[numberValidator]',
    providers: [{provide: NG_VALIDATORS, useExisting: NumberValidatorDirective, multi: true}]
})
export class NumberValidatorDirective implements Validator {
    validate(control: UntypedFormControl): { [key: string]: any } | null {
        const value = control.value;
        const regex = new RegExp('^[0-9]*$');

        if (value && regex.test(value) === false) {
            return { 'numberValidator': true };
        }

        return null;
    }
}
