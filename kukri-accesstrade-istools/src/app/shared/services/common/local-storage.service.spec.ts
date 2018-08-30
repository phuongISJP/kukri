import { TestBed, inject } from '@angular/core/testing';
import { LocalStorageService } from "./local-storage.service";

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

  it('#setBooleanItem should set item one of string when given value is true', () => {
      // given
      let key = 'key';
      let value = true;
      let expected = '1';

      // when
      underTest.setBooleanItem(key, value);

      // then
      let actual = localStorage.getItem(key);
      assert(actual, expected);
  });

  it('#setBooleanItem should set item one of string when given value is false', () => {
      // given
      let key = 'key';
      let value = false;
      let expected = '0';

      // when
      underTest.setBooleanItem(key, value);

      // then
      let actual = localStorage.getItem(key);
      assert(actual, expected);
  });

  it('#getBooleanItem should get true when given item is one of string', () => {
      // given
      let key = 'key';
      let expected = true;
      localStorage.setItem(key, '1');

      // when
      let actual = underTest.getBooleanItem(key);

      // then
      assert(actual, expected);
  });

  it('#getBooleanItem should get false when given item is zero of string', () => {
      // given
      let key = 'key';
      let expected = false;
      localStorage.setItem(key, '0');

      // when
      let actual = underTest.getBooleanItem(key);

      // then
      assert(actual, expected);
  });

  it('#setItem should set correct item to string when called', () => {
      // given
      let key = 'key';
      let value = 1;
      let expected = '1';

      // when
      underTest.setItem(key, value);

      // then
      let actual = localStorage.getItem(key);
      assert(actual, expected);
  });

  it('#removeItem should remove item when called', () => {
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

  it('#getStringItem should get correct item when called', () => {
      // given
      let key = 'key';
      let expected = 'value';
      localStorage.setItem(key, expected);

      // when
      let actual = underTest.getStringItem(key);

      // then
      assert(actual, expected);
  });

  it('#getNumberItem should get correct item when called', () => {
      // given
      let key = 'key';
      let value = '1';
      let expected = 1;
      localStorage.setItem(key, value);

      // when
      let actual = underTest.getNumberItem(key);

      // then
      assert(actual, expected);
  });

  it('#getLength should get correct length when called', () => {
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
      assert(actual, expected);
  });

  it('#getKey should get correct key when called', () => {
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
      assert(actual, expected);
  });
});

function assert(actual: any, expected: any) {
    expect(actual).not.toBeNull();
    expect(actual).toBe(expected);
}