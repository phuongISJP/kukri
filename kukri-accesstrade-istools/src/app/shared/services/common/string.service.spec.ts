import { TestBed } from '@angular/core/testing';
import { StringService } from './string.service';
import { ReflectiveInjector } from '@angular/core';

describe('StringService Test', () => {
  let underTest: StringService;
  beforeEach(() => {
    this.injector = ReflectiveInjector.resolveAndCreate([
      StringService
    ]);
    underTest = this.injector.get(StringService);
  });

  it('#encodeBase64 should return encoded text by base64 when called', () => {
      // given
      let text = 'accesstrade';
      let expected = 'YWNjZXNzdHJhZGU';

      // when
      let actual = underTest.encodeBase64(text);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#hashMd5 should return hashed text by md5 when called', () => {
      // given
      let text = 'accesstrade';
      let expected = 'c210e60c591f0e43b2ce90f62bceb39c';

      // when
      let actual = underTest.hashMd5(text);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#hashSha256 should return hashed text by sha256 when called', (done: DoneFn) => {
      // given
      let text = 'accesstrade';
      let expected = '6574460bbcefbb7e1e519b4abe36c6647c7d9d794be9eae18e6ccb013bfb1ef7';

      // when
      let actualObservable = underTest.hashSha256(text);

      // then
      expect(actualObservable).not.toBeNull();
      actualObservable.subscribe(actual => {
          expect(actual).toBe(expected);
          done();
      });
  });

  it('#unit8ArrayToString should return correct text when called', () => {
      // given
      let uint8Array = new Uint8Array([97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101]);
      let expected = 'accesstrade';

      // when
      let actual = underTest.uint8ArrayToString(uint8Array);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#stringToUint8Array should return correct uint8Array when called', () => {
      // given
      let text = 'accesstrade';

      // when
      let actual = underTest.stringToUint8Array(text);

      // then
      expect(actual).not.toBeNull();
      expect(actual.length).toBe(11);
      expect(actual[0]).toBe(97);
      expect(actual[1]).toBe(99);
      expect(actual[2]).toBe(99);
      expect(actual[3]).toBe(101);
      expect(actual[4]).toBe(115);
      expect(actual[5]).toBe(115);
      expect(actual[6]).toBe(116);
      expect(actual[7]).toBe(114);
      expect(actual[8]).toBe(97);
      expect(actual[9]).toBe(100);
      expect(actual[10]).toBe(101);
  });

  it('#stringToArrayBuffer should return correct ArrayBuffer when called', () => {
      // given
      let text = 'accesstrade';

      // when
      let actual = underTest.stringToArrayBuffer(text);

      // then
      expect(actual).not.toBeNull();
      expect(actual.byteLength).toBe(11);
      expect(actual[0]).toBe(97);
      expect(actual[1]).toBe(99);
      expect(actual[2]).toBe(99);
      expect(actual[3]).toBe(101);
      expect(actual[4]).toBe(115);
      expect(actual[5]).toBe(115);
      expect(actual[6]).toBe(116);
      expect(actual[7]).toBe(114);
      expect(actual[8]).toBe(97);
      expect(actual[9]).toBe(100);
      expect(actual[10]).toBe(101);
  });

  it('#hex should return correct text when called', () => {
      // TODO
  });

  it('#contains should return true when text contains the given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'accesstrade';
      let expected = true;

      // when
      let actual = underTest.contains(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('#contains should return false when text no contains the given keyword', () => {
      // given
      let text = 'interspace is company';
      let keyword = 'accesstrade';
      let expected = false;

      // when
      let actual = underTest.contains(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('#startWith should return true when text prefix is given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'accesstrade';
      let expected = true;

      // when
      let actual = underTest.startsWith(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('#startWith should return false when text prefix is given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'platform';
      let expected = false;

      // when
      let actual = underTest.startsWith(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('#endsWith should return true when text suffix is given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'platform';
      let expected = true;

      // when
      let actual = underTest.endsWith(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('#endsWith should return false when text suffix is given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'accesstrade';
      let expected = false;

      // when
      let actual = underTest.endsWith(text, keyword);

      // then
      expect(actual).toBe(expected);
  });
});
