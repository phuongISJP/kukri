import { ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';

export const lessThanInvalidKey = 'lessThanInvalid';

export class LessThanValidator {
    static validate( greaterThanEqualKey: string, lessThanKey: string ): ValidatorFn {
        return ( formGroup: AbstractControl ): ValidationErrors | null => {
            const greaterThanEqualControl = formGroup.get( greaterThanEqualKey );
            const lessThanControl = formGroup.get( lessThanKey );
            if ( greaterThanEqualControl && lessThanControl ) {
                const lessThanValue = Number( lessThanControl.value );
                const greaterThanEqualValue = Number( greaterThanEqualControl.value );
                if ( lessThanValue && lessThanValue <= greaterThanEqualValue ) {
                    lessThanControl.setErrors( { [lessThanInvalidKey]: true } );
                } else {
                    const errors = lessThanControl.errors;
                    if ( lessThanControl.errors && lessThanControl.errors[lessThanInvalidKey] ) {
                        delete lessThanControl.errors[lessThanInvalidKey];
                        lessThanControl.setErrors( Object.keys( errors ).length > 0 ? errors : null );
                    }
                }
            }
            return null;
        };
    }
}
