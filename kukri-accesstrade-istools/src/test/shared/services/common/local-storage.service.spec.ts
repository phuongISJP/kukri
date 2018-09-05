import { TestBed, inject } from '@angular/core/testing';
import { LocalStorageService } from "../../../../app";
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

  it('Method setBooleanItem SHOULD set item one of string WHEN given value is true', () => {
      // given
      let key = 'key';
      let value = true;
      let expected = '1';

      // when
      underTest.setBooleanItem(key, value);

      // then
      let actual = localStorage.getItem(key);
      Assert.assertSame(expected, actual);
  });

  it('Method setBooleanItem SHOULD set item one of string WHEN given value is false', () => {
      // given
      let key = 'key';
      let value = false;
      let expected = '0';

      // when
      underTest.setBooleanItem(key, value);

      // then
      let actual = localStorage.getItem(key);
      Assert.assertSame(expected, actual);
  });

  it('Method getBooleanItem SHOULD get true WHEN given item is one of string', () => {
      // given
      let key = 'key';
      let expected = true;
      localStorage.setItem(key, '1');

      // when
      let actual = underTest.getBooleanItem(key);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getBooleanItem SHOULD get false WHEN given item is zero of string', () => {
      // given
      let key = 'key';
      let expected = false;
      localStorage.setItem(key, '0');

      // when
      let actual = underTest.getBooleanItem(key);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method setItem SHOULD set correct item to string WHEN called', () => {
      // given
      let key = 'key';
      let value = 1;
      let expected = '1';

      // when
      underTest.setItem(key, value);

      // then
      let actual = localStorage.getItem(key);
      Assert.assertSame(expected, actual);
  });

  it('Method removeItem SHOULD remove item WHEN called', () => {
      // given
      let key = 'key';
      let value = 'value';
      localStorage.setItem(key, value);

      // when
      underTest.removeItem(key);

      // then
      let actual = localStorage.getItem(key);
      expect(actual).toBeNull();
  });

  it('Method getStringItem SHOULD get correct item WHEN called', () => {
      // given
      let key = 'key';
      let expected = 'value';
      localStorage.setItem(key, expected);

      // when
      let actual = underTest.getStringItem(key);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getNumberItem SHOULD get correct item WHEN called', () => {
      // given
      let key = 'key';
      let value = '1';
      let expected = 1;
      localStorage.setItem(key, value);

      // when
      let actual = underTest.getNumberItem(key);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getLength SHOULD get correct length WHEN called', () => {
      // given
      let key1 = 'key1';
      let value1 = 'value1';
      let key2 = 'key2';
      let value2 = 'value2';
      let expected = 2;
      localStorage.setItem(key1, value1);
      localStorage.setItem(key2, value2);

      // when
      let actual = underTest.getLength();

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getKey SHOULD get correct key WHEN called', () => {
      // given
      let key1 = 'key1';
      let value1 = 'value1';
      let key2 = 'key2';
      let value2 = 'value2';
      let expected = 'key2';
      localStorage.setItem(key1, value1);
      localStorage.setItem(key2, value2);

      // when
      let actual = underTest.getKey(1);

      // then
      Assert.assertSame(expected, actual);
  });
});
