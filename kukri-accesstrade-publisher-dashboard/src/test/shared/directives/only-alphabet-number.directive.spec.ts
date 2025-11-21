import { FormControl } from '@angular/forms';
import { ADDITIONAL_SUB_ID } from 'src/app/shared/constants/additional-sub-id';
import { OnlyAlphabetNumberDirective } from 'src/app/shared/directives/only-alphanumeric/only-alphabet-number.directive';

describe('OnlyAlphabetNumberDirective', () => {
    let directive: OnlyAlphabetNumberDirective;

    beforeEach(() => {
        directive = new OnlyAlphabetNumberDirective();
    });

    it('Method validate SHOULD return null WHEN control contains allowed characters', () => {
        // given
        const validValue = `TestValue123_-+[]{}()$${ADDITIONAL_SUB_ID.DEFAULT_VALUE}`;
        const control = new FormControl(validValue);

        // when
        const result = directive.validate(control);

        // then
        expect(result).toBeNull();
    });

    it('Method validate SHOULD return error WHEN control contains disallowed characters', () => {
        // given
        const control = new FormControl('Invalid value!');

        // when
        const result = directive.validate(control);

        // then
        expect(result).toEqual({ onlyAlphabetNumber: true });
    });

    it('Method validate SHOULD return null WHEN value is empty string', () => {
        // given
        const control = new FormControl('');

        // when
        const result = directive.validate(control);

        // then
        expect(result).toBeNull();
    });
});
