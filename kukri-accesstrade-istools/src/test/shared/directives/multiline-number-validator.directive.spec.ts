import { TestBed, inject } from '@angular/core/testing';
import { MultilineNumberValidatorDirective } from '../../../app';
import { FormControl } from '@angular/forms';
import { Assert } from '../../assert';

describe('MultilineNumberValidatorDirective Test', () => {
  let underTest: MultilineNumberValidatorDirective;

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [MultilineNumberValidatorDirective]
      });
  });

  beforeEach(inject([MultilineNumberValidatorDirective], (
          multilineNumberValidatorDirective: MultilineNumberValidatorDirective) => {
      underTest = multilineNumberValidatorDirective;
  }));

  it('Method validate SHOULD return null WHEN given value is valid', () => {
      // given
      let control = new FormControl();
      let value = '1\n2\n3';
      control.setValue(value);
      spyOn(underTest, 'isValidateValue').and.returnValue(true);

      // when
      let actual = underTest.validate(control);

      // then
      expect(actual).toBeNull();
      expect(underTest.isValidateValue).toHaveBeenCalledWith(value);
  });

  it('Method validate SHOULD return value WHEN given value is invalid', () => {
      // given
      let control = new FormControl();
      let value = '1\n2\n3';
      control.setValue(value);
      spyOn(underTest, 'isValidateValue').and.returnValue(false);

      // when
      let actual = underTest.validate(control);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toEqual({'numericalInvalid': {value: value}});
      expect(underTest.isValidateValue).toHaveBeenCalledWith(value);
  });

  it('Method isValidateValue SHOULD return true WHEN given value is null', () => {
      // given
      let value = null;
      let expected = true;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValidateValue SHOULD return true WHEN given value is empty', () => {
      // given
      let value = '';
      let expected = true;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValidateValue SHOULD return true WHEN given value is empty', () => {
      // given
      let value = '';
      let expected = true;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValidateValue SHOULD return true WHEN given value is single number', () => {
      // given
      let value = '1';
      let expected = true;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValidateValue SHOULD return false WHEN given value is single string', () => {
      // given
      let value = 'a';
      let expected = false;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValidateValue SHOULD return true WHEN given value is multiline number and empty', () => {
      // given
      let value = '1\n2\n';
      let expected = true;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValidateValue SHOULD return true WHEN given value is multiline number', () => {
      // given
      let value = '1\n256';
      let expected = true;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValidateValue SHOULD return false WHEN given value is multiline number and string', () => {
      // given
      let value = '1\nb';
      let expected = false;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValidateValue SHOULD return false WHEN given value is multiline number and string', () => {
      // given
      let value = 'a\nb';
      let expected = false;

      // when
      let actual = underTest.isValidateValue(value);

      // then
      Assert.assertSame(expected, actual);
  });
});
