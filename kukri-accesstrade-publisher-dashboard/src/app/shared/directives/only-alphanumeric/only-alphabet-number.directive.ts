import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, Validator, ValidatorFn } from '@angular/forms';
import { ADDITIONAL_SUB_ID } from '../../constants';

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
            const isAllowed = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_REGEX.test( value );
            return isAllowed ? null : { onlyAlphabetNumber: true };
        };
    }
}
