import {Directive} from '@angular/core';
import {AbstractControl, NG_VALIDATORS, Validator, ValidatorFn} from '@angular/forms';

@Directive({
    selector: '[whitespaceValidator]',
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: WhitespaceValidatorDirective,
            multi: true
        }
    ]
})
export class WhitespaceValidatorDirective implements Validator{
    validate(control: AbstractControl): { [key: string]: any } | null {
        const validator = this.customValidator();
        return validator(control);
    }

    customValidator(): ValidatorFn {
        return (control: AbstractControl): { [key: string]: any } | null => {
            const value = control.value;
            if (value === null || value === '') {
                return null;
            }
            const isAllowed = /\S/.test(value);
            return isAllowed ? null : { whitespaceValidator: true };
        };
    }
}
