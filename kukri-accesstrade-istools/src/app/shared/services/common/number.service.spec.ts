import { TestBed } from '@angular/core/testing';
import { NumberService } from './number.service';
import { ReflectiveInjector } from '@angular/core';

describe('NumberService Test', () => {
  let underTest: NumberService;
  beforeEach(() => {
    this.injector = ReflectiveInjector.resolveAndCreate([
      NumberService
    ]);
    underTest = this.injector.get(NumberService);
  });

  it('#getSignumOf should return plus sign when given two', () => {
      // given
      let num = 2;
      let expected = '+';

      // when
      let actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#getSignumOf should return plus sign when given zero', () => {
      // given
      let num = 0;
      let expected = '+';

      // when
      let actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#getSignumOf should return minus sign when given minus two', () => {
      // given
      let num = -2;
      let expected = '-';

      // when
      let actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#getAbsoluteValueOf should return two when given two', () => {
      // given
      let num = 2;
      let expected = 2;

      // when
      let actual = underTest.getAbsoluteValueOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#getAbsoluteValueOf should return two when given minus two', () => {
      // given
      let num = -2;
      let expected = 2;

      // when
      let actual = underTest.getAbsoluteValueOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });
});
