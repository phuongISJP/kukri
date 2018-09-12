import { TestBed, inject } from '@angular/core/testing';
import { NumberService } from '../../../../app';

describe('NumberService Test', () => {
  let underTest: NumberService;

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [NumberService]
      });
  });

  beforeEach(inject([NumberService], (numberService: NumberService) => {
      underTest = numberService;
  }));

  it('Method getSignumOf SHOULD return plus sign WHEN given two', () => {
      // given
      let num = 2;
      let expected = '+';

      // when
      let actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method getSignumOf SHOULD return plus sign WHEN given zero', () => {
      // given
      let num = 0;
      let expected = '+';

      // when
      let actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method getSignumOf SHOULD return minus sign WHEN given minus two', () => {
      // given
      let num = -2;
      let expected = '-';

      // when
      let actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method getAbsoluteValueOf SHOULD return two WHEN given two', () => {
      // given
      let num = 2;
      let expected = 2;

      // when
      let actual = underTest.getAbsoluteValueOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method getAbsoluteValueOf SHOULD return two WHEN given minus two', () => {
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
