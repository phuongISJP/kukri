import { TestBed, inject } from '@angular/core/testing';
import { StringService } from '../../../../app';

describe('StringService Test', () => {
  let underTest: StringService;

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [StringService]
      });
  });

  beforeEach(inject([StringService], (stringService: StringService) => {
      underTest = stringService;
  }));

  it('Method encodeBase64 SHOULD return encoded text by base64 WHEN called', () => {
      // given
      let text = 'accesstrade';
      let expected = 'YWNjZXNzdHJhZGU';

      // when
      let actual = underTest.encodeBase64(text);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method hashMd5 SHOULD return hashed text by md5 WHEN called', () => {
      // given
      let text = 'accesstrade';
      let expected = 'c210e60c591f0e43b2ce90f62bceb39c';

      // when
      let actual = underTest.hashMd5(text);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method hashSha256 SHOULD return hashed text by sha256 WHEN called', (done: DoneFn) => {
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

  it('Method unit8ArrayToString SHOULD return correct text WHEN called', () => {
      // given
      let uint8Array = new Uint8Array([97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101]);
      let expected = 'accesstrade';

      // when
      let actual = underTest.uint8ArrayToString(uint8Array);

      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('Method stringToUint8Array SHOULD return correct uint8Array WHEN called', () => {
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

  it('Method stringToArrayBuffer SHOULD return correct ArrayBuffer WHEN called', () => {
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

  it('Method hex SHOULD return correct text WHEN called', () => {
      // TODO
  });

  it('Method contains SHOULD return true WHEN text contains the given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'accesstrade';
      let expected = true;

      // when
      let actual = underTest.contains(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('Method contains SHOULD return false WHEN text no contains the given keyword', () => {
      // given
      let text = 'interspace is company';
      let keyword = 'accesstrade';
      let expected = false;

      // when
      let actual = underTest.contains(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('Method startWith SHOULD return true WHEN text prefix is given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'accesstrade';
      let expected = true;

      // when
      let actual = underTest.startsWith(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('Method startWith SHOULD return false WHEN text prefix is given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'platform';
      let expected = false;

      // when
      let actual = underTest.startsWith(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('Method endsWith SHOULD return true WHEN text suffix is given keyword', () => {
      // given
      let text = 'accesstrade is platform';
      let keyword = 'platform';
      let expected = true;

      // when
      let actual = underTest.endsWith(text, keyword);

      // then
      expect(actual).toBe(expected);
  });

  it('Method endsWith SHOULD return false WHEN text suffix is given keyword', () => {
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
