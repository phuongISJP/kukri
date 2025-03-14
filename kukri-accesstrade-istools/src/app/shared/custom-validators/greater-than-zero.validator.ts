import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function greaterThanZeroValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        if (control.value !== null && control.value <= 0) {
            return { greaterThanZero: true };
        }
        return null;
    };
}
