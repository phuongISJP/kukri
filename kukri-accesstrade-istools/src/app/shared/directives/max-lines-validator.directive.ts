import {Directive, Input} from '@angular/core';
import {AbstractControl, NG_VALIDATORS, Validator} from '@angular/forms';

@Directive({
    selector: '[maxLinesValidator]',
    providers: [{provide: NG_VALIDATORS, useExisting: MaxLinesValidatorDirective, multi: true}]
})
export class MaxLinesValidatorDirective implements Validator {
    @Input('maxLinesValidator') multilineValidator: number;
    validate(control: AbstractControl): { [key: string]: any } | null {
        return this.isValid(control.value) ? null : {'maxLinesExceed': {value: control.value}};
    }

    isValid(value: string): boolean {
        if (value == null || value.length == 0) {
            return true;
        }
        const values: string[] = value.split('\n');
        return values.filter(item => item.trim().length > 0).length <= this.multilineValidator;
    }
}
