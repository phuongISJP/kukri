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
    whitespaceRegex = /^\s*$/;
    validate(control: AbstractControl): { [key: string]: any } | null {
        const validator = this.customValidator();
        return validator(control);
    }

    customValidator(): ValidatorFn {
        return (control: AbstractControl): { [key: string]: any } | null => {
            let value = control.value;
            const isAllowed = value && value.trim().length > 0;
            return isAllowed ? null : { whitespaceValidator: true };
        };
    }
}
