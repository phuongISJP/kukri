import { Directive, Input } from '@angular/core';
import { NG_VALIDATORS, Validator, AbstractControl, ValidatorFn } from '@angular/forms';

@Directive({
  selector: '[multilineNumberValidator]',
  providers: [{provide: NG_VALIDATORS, useExisting: MultilineNumberValidatorDirective, multi: true}]
})
export class MultilineNumberValidatorDirective implements Validator {
   @Input('multilineNumberValidator') multilineValidator: string;
   regex = '(^$|^\\d+$)';

   validate(control: AbstractControl): {[key: string]: any} | null {
    return this.isValid(control.value) ? null : {'numericalInvalid': {value: control.value},
        'numericalInvalidWithValue': {value: this.findInvalid(control.value)}};
  }

   isValid(multilineValue: string): boolean {
      if (multilineValue == null || multilineValue.length == 0) {
          return true;
      }
      var reg = new RegExp(this.regex);
      let values: string[] = multilineValue.split('\n')
      for (let index in values) {
          if (!reg.test(values[index])) {
              return false;
          };
      }
      return true;
  }

   findInvalid(values: string): string[] {
      return values.split( "\n" ).filter(id => !this.isValid1(id));
  }

   isValid1(value: string): boolean {
      var reg = new RegExp(this.regex);
      if (!reg.test(value)) {
          return false;
      };
      return true;
  }
}
