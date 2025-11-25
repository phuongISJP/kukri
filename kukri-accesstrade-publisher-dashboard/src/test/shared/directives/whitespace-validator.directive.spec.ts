import { FormControl } from '@angular/forms';
import { WhitespaceValidatorDirective } from 'src/app/shared/directives/whitespace-validator/whitespace-validator.directive';

describe('WhitespaceValidatorDirective', () => {
    let directive: WhitespaceValidatorDirective;

    beforeEach(() => {
        directive = new WhitespaceValidatorDirective();
    });

    it('Method validate SHOULD return null WHEN value is null or empty', () => {
        // given
        const nullControl = new FormControl(null);
        const emptyControl = new FormControl('');

        // when
        const nullResult = directive.validate(nullControl);
        const emptyResult = directive.validate(emptyControl);

        // then
        expect(nullResult).toBeNull();
        expect(emptyResult).toBeNull();
    });

    it('Method validate SHOULD return error WHEN value contains only whitespace', () => {
        // given
        const control = new FormControl('   ');

        // when
        const result = directive.validate(control);

        // then
        expect(result).toEqual({ whitespaceValidator: true });
    });

    it('Method validate SHOULD return null WHEN value includes non-whitespace characters', () => {
        // given
        const trimmedControl = new FormControl('value');
        const spacedControl = new FormControl('  value  ');

        // when
        const trimmedResult = directive.validate(trimmedControl);
        const spacedResult = directive.validate(spacedControl);

        // then
        expect(trimmedResult).toBeNull();
        expect(spacedResult).toBeNull();
    });
});
