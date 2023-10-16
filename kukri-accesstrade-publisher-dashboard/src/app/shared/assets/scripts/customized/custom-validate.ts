import { AbstractControl } from '@angular/forms';

export function removeError( control: AbstractControl, errorKey: string ) {
    const errors = control.errors;
    if ( errors && errors[errorKey] ) {
        delete errors[errorKey];
        control.setErrors( Object.keys( errors ).length > 0 ? errors : null );
    }
}

export function setControlError( control: AbstractControl, errorKey: string ) {
    const errors = control.errors;
    if ( !errors || !errors[errorKey] ) {
        control.setErrors( { [errorKey]: true } );
    }
}
