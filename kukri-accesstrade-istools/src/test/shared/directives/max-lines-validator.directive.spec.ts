import {inject, TestBed} from '@angular/core/testing';
import {MaxLinesValidatorDirective} from '../../../app';
import {UntypedFormControl} from "@angular/forms";

describe('MaxLinesValidatorDirective Test', () => {
    let underTest: MaxLinesValidatorDirective;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [MaxLinesValidatorDirective]
        });
    });

    beforeEach(inject([MaxLinesValidatorDirective], (
        maxLinesValidatorDirective: MaxLinesValidatorDirective) => {
        underTest = maxLinesValidatorDirective;
    }));

    it('Method validate SHOULD return null WHEN given FormControl is valid', () => {
        // given
        const control = new UntypedFormControl();
        const value = '1\n2\n3';
        control.setValue(value);
        spyOn(underTest, 'isValid').and.returnValue(true);

        // when
        const actual = underTest.validate(control);

        // then
        expect(actual).toBeNull();
        expect(underTest.isValid).toHaveBeenCalledWith(value);
    });

    it('Method validate SHOULD return value WHEN given FormControl is invalid', () => {
        // given
        underTest.multilineValidator = 2;
        const control = new UntypedFormControl();
        const value = '1\n2\n3';
        control.setValue(value);
        spyOn(underTest, 'isValid').and.returnValue(false);

        // when
        const actual = underTest.validate(control);

        // then
        expect(actual).not.toBeNull();
        expect(actual).toEqual({'maxLinesExceed': {value: value}});
        expect(underTest.isValid).toHaveBeenCalledWith(value);
    });

    it('Method isValid SHOULD return true for a valid value within the limit', () => {
        // given
        underTest.multilineValidator = 2;

        // when
        const result = underTest.isValid('12\n23');

        // then
        expect(result).toBeTruthy();
    });

    it('Method isValid SHOULD return false for valid values exceeding the limit', () => {
        // given
        underTest.multilineValidator = 2;

        // when
        const result = underTest.isValid('12\n23\n24');

        // then
        expect(result).toBeFalsy();
    });

    it('Method isValid SHOULD return false for an invalid value exceeding the limit', () => {
        // given
        underTest.multilineValidator = 2;

        // when
        const result = underTest.isValid('Line 1\nLine 2\nLine 3');

        // then
        expect(result).toBeFalsy();
    });

    it('Method isValid SHOULD return true WHEN have empty lines', () => {
        // given
        underTest.multilineValidator = 2;

        // when
        const result = underTest.isValid('\n\n\n');

        // then
        expect(result).toBeTruthy();
    });

    it('Method isValid SHOULD return true WHEN given value is null', () => {
        // given
        underTest.multilineValidator = 2;

        // when
        const result = underTest.isValid(null);

        // then
        expect(result).toBeTruthy();
    });

    it('Method isValid SHOULD return true WHEN given value is empty', () => {
        // given
        underTest.multilineValidator = 2;

        // when
        const result = underTest.isValid('');

        // then
        expect(result).toBeTruthy();
    });
});
