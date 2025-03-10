import { Directive, Input } from '@angular/core';
import { NG_VALIDATORS, Validator, UntypedFormControl, FormGroupDirective } from '@angular/forms';

@Directive({
    selector: '[appUniqueValueValidator]',
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: UniqueValueValidatorDirective,
            multi: true,
        },
    ],
})
export class UniqueValueValidatorDirective implements Validator {
    @Input('appUniqueValueValidator') formArrayName: string;

    constructor(private formGroupDirective: FormGroupDirective) {}

    validate(control: UntypedFormControl): { [key: string]: any } | null {
        const formArray = this.formGroupDirective.form.get(this.formArrayName);
        const value = control.value;

        if (formArray && Array.isArray(formArray.value)) {
            const duplicate = formArray.value.some((item: any) => item === value);
            if (duplicate) {
                return { 'appUniqueValueValidator': true };
            }
        }

        return null;
    }
}
