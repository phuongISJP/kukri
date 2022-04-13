import { TestBed, inject } from '@angular/core/testing';
import { LocalStorageService } from '../../../../app';
import { Assert } from '../../../assert';

describe('LocalizationService Test', () => {
  let underTest: LocalStorageService;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ LocalStorageService ]
     });
  });

  beforeEach(inject([LocalStorageService], (localStorageService: LocalStorageService) => {
      underTest = localStorageService;
  }));

  afterEach(() => {
     localStorage.clear();
  });

    afterEach(() => {
        TestBed.resetTestingModule();
    });

  it('Method setBooleanItem SHOULD set item one of string WHEN given value is true', () => {
      // given
      const key = 'key';
      const value = true;
      const expected = '1';

      // when
      underTest.setBooleanItem(key, value);

      // then
      const actual = localStorage.getItem(key);
      Assert.assertSame(expected, actual);
  });

  it('Method setBooleanItem SHOULD set item one of string WHEN given value is false', () => {
      // given
      const key = 'key';
      const value = false;
      const expected = '0';

      // when
      underTest.setBooleanItem(key, value);

      // then
      const actual = localStorage.getItem(key);
      Assert.assertSame(expected, actual);
  });

  it('Method getBooleanItem SHOULD get true WHEN given item is one of string', () => {
      // given
      const key = 'key';
      const expected = true;
      localStorage.setItem(key, '1');

      // when
      const actual = underTest.getBooleanItem(key);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getBooleanItem SHOULD get false WHEN given item is zero of string', () => {
      // given
      const key = 'key';
      const expected = false;
      localStorage.setItem(key, '0');

      // when
      const actual = underTest.getBooleanItem(key);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method setItem SHOULD set correct item to string WHEN called', () => {
      // given
      const key = 'key';
      const value = 1;
      const expected = '1';

      // when
      underTest.setItem(key, value);

      // then
      const actual = localStorage.getItem(key);
      Assert.assertSame(expected, actual);
  });

  it('Method removeItem SHOULD remove item WHEN called', () => {
      // given
      const key = 'key';
      const value = 'value';
      localStorage.setItem(key, value);

      // when
      underTest.removeItem(key);

      // then
      const actual = localStorage.getItem(key);
      expect(actual).toBeNull();
  });

  it('Method getStringItem SHOULD get correct item WHEN called', () => {
      // given
      const key = 'key';
      const expected = 'value';
      localStorage.setItem(key, expected);

      // when
      const actual = underTest.getStringItem(key);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getNumberItem SHOULD get correct item WHEN called', () => {
      // given
      const key = 'key';
      const value = '1';
      const expected = 1;
      localStorage.setItem(key, value);

      // when
      const actual = underTest.getNumberItem(key);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getLength SHOULD get correct length WHEN called', () => {
      // given
      const key1 = 'key1';
      const value1 = 'value1';
      const key2 = 'key2';
      const value2 = 'value2';
      const expected = 2;
      localStorage.setItem(key1, value1);
      localStorage.setItem(key2, value2);

      // when
      const actual = underTest.getLength();

      // then
      Assert.assertSame(expected, actual);
  });
});
