import { Directive, Input } from '@angular/core';
import { NG_VALIDATORS, Validator, AbstractControl, ValidatorFn } from '@angular/forms';

@Directive({
  selector: '[multilineNumberValidator]',
  providers: [{provide: NG_VALIDATORS, useExisting: MultilineNumberValidatorDirective, multi: true}]
})
export class MultilineNumberValidatorDirective implements Validator {
   @Input('multilineNumberValidator') multilineValidator: string;
    
  validate(control: AbstractControl): {[key: string]: any} | null {
    return this.isValidateValue(control.value, '(^$|^\\d+$)') ? null : {'numericalInvalid': {value: control.value}};
  }

  isValidateValue(multilineValue: string, regex: string): boolean {
      if (multilineValue == null || multilineValue.length == 0) {
          return true;
      }
      var reg = new RegExp(regex);
      let values: string[] = multilineValue.split('\n')
      for (let index in values) {
          if (!reg.test(values[index])) {
              return false;
          };
      }
      return true;
  }
}
