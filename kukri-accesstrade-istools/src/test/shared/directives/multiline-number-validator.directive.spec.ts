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

  it('Method validate SHOULD return null WHEN given FormControl is valid', () => {
      // given
      const control = new FormControl();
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
      const control = new FormControl();
      const value = '1\n2\n3';
      control.setValue(value);
      spyOn(underTest, 'isValid').and.returnValue(false);

      // when
      const actual = underTest.validate(control);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toEqual({'numericalInvalid': {value: value}});
      expect(underTest.isValid).toHaveBeenCalledWith(value);
  });

  it('Method isValid SHOULD return true WHEN given value is null', () => {
      // given
      const value = null;
      const expected = true;

      // when
      const actual = underTest.isValid(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValid SHOULD return true WHEN given value is empty', () => {
      // given
      const value = '';
      const expected = true;

      // when
      const actual = underTest.isValid(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValid SHOULD return true WHEN given value is single number', () => {
      // given
      const value = '1';
      const expected = true;

      // when
      const actual = underTest.isValid(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValid SHOULD return false WHEN given value is single string', () => {
      // given
      const value = 'a';
      const expected = false;

      // when
      const actual = underTest.isValid(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValid SHOULD return true WHEN given value is multiline number and empty', () => {
      // given
      const value = '1\n2\n';
      const expected = true;

      // when
      const actual = underTest.isValid(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValid SHOULD return true WHEN given value is multiline number', () => {
      // given
      const value = '1\n256';
      const expected = true;

      // when
      const actual = underTest.isValid(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValid SHOULD return false WHEN given value is multiline number and string', () => {
      // given
      const value = '1\nb';
      const expected = false;

      // when
      const actual = underTest.isValid(value);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method isValid SHOULD return false WHEN given value is multiline number and string', () => {
      // given
      const value = 'a\nb';
      const expected = false;

      // when
      const actual = underTest.isValid(value);

      // then
      Assert.assertSame(expected, actual);
  });

  afterEach(() => {
      TestBed.resetTestingModule();
  });
});
