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

    afterAll( () => {
        TestBed.resetTestingModule();
    } );

  it('Method getSignumOf SHOULD return plus sign WHEN given two', () => {
      // given
      const num = 2;
      const expected = '+';

      // when
      const actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method getSignumOf SHOULD return plus sign WHEN given zero', () => {
      // given
      const num = 0;
      const expected = '+';

      // when
      const actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method getSignumOf SHOULD return minus sign WHEN given minus two', () => {
      // given
      const num = -2;
      const expected = '-';

      // when
      const actual = underTest.getSignumOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method getAbsoluteValueOf SHOULD return two WHEN given two', () => {
      // given
      const num = 2;
      const expected = 2;

      // when
      const actual = underTest.getAbsoluteValueOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method getAbsoluteValueOf SHOULD return two WHEN given minus two', () => {
      // given
      const num = -2;
      const expected = 2;

      // when
      const actual = underTest.getAbsoluteValueOf(num);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });
});
