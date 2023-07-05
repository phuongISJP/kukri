import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator, ValidatorFn } from '@angular/forms';

@Directive( {
    selector: '[appOnlyAlphabetNumber]',
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: OnlyAlphabetNumberDirective,
            multi: true
        }
    ]
} )
export class OnlyAlphabetNumberDirective implements Validator {
    validate( control: AbstractControl ): { [key: string]: any } | null {
        const validator = this.customValidator();
        return validator( control );
    }

    customValidator(): ValidatorFn {
        return ( control: AbstractControl ): { [key: string]: any } | null => {
            const value = control.value;
            const allowedCharacters = /^[a-zA-Z0-9]*$/;
            const isAllowed = allowedCharacters.test( value );
            return isAllowed ? null : { onlyAlphabetNumber: true };
        };
    }
}
