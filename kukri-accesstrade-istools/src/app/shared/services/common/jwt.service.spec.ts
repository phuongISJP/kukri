import { TestBed, inject, async } from '@angular/core/testing';
import { MockBackend, MockConnection } from '@angular/http/testing';
import { JwtService } from "./jwt.service";
import { StringService } from './string.service';
import { MomentService } from './moment.service';
import { Http, RequestOptions, Response, ResponseOptions, Headers, BaseRequestOptions } from '@angular/http'
import { apiRequestHeader, localStorageName, subtleCrypto,
} from '../../constants';
import { Observable } from 'rxjs';

describe('JwtService Test', () => {
  const headerBase64: string = 'eyJhbGciOiJIUzI1NiJ9';
  const algorithmName: string = 'HMAC';
  const hashName: string = subtleCrypto.digest.algorithm.sha256;
  const localTimestampKey: string = 'theMomentOfGettingApiTimestamp'
  const timestampApiPath: string = 'http://localhost:8338/timestamp';
  const apiTimestampKey: string = "timestampApi"
    
  let underTest: JwtService;
  let momentService: MomentService;
  let stringService: StringService;
  let http: Http;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ JwtService, MomentService, StringService,
                 BaseRequestOptions,
                 MockBackend,
                 {
                     provide: Http, useFactory: ( backend, options ) => {
                         return new Http( backend, options );
                     }, deps: [ MockBackend, BaseRequestOptions ]
                 } ]
     });
  });

  beforeEach(inject([JwtService, MomentService, StringService, Http], (
          jwtService: JwtService,
          momentServiceInjection: MomentService,
          stringServiceInjection: StringService,
          httpInjection: Http) => {
      momentService = momentServiceInjection;
      stringService = stringServiceInjection;
      http = httpInjection;
      underTest = jwtService;
  }));

  afterEach(() => {
      localStorage.clear();
  });

  it('#loadAuthInfo should get correct items from localStorage when called', () => {
      // given
      let userUid = 'userUid';
      let secretKey = 'secretKey';
      localStorage.setItem(userUid, userUid);
      localStorage.setItem(secretKey, secretKey);

      // when
      underTest.loadAuthInfo();

      // then
      assert(underTest.userUid, userUid);
      assert(underTest.secretKey, secretKey);
  });

  it('#generateCryptoKey should get correct key when called', async(() => {
      // given
      let secretKey = 'secretKey';
      let uint8Array = new Uint8Array([97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101]);
      spyOn(stringService, 'stringToUint8Array').and.returnValue(uint8Array);
      let cryptoKey;
      crypto.subtle.importKey(
          subtleCrypto.importKeyForSign.format,
          uint8Array,
          {
              name: 'HMAC',
              hash: {
                  name: subtleCrypto.digest.algorithm.sha256
              }
          },
          false,
          subtleCrypto.importKeyForSign.usages
      ).then(( key: CryptoKey ) => { cryptoKey = key; });

      // when
      let actualPromise = underTest.generateCryptoKey(secretKey);

      // then
      actualPromise.then(( actual: CryptoKey ) => {
          crypto.subtle.importKey(
              subtleCrypto.importKeyForSign.format,
              uint8Array,
              {
                  name: algorithmName,
                  hash: {
                      name: hashName
                  }
              },
              false,
              subtleCrypto.importKeyForSign.usages
          ).then(( expected: CryptoKey ) => {
              expect(actual).not.toBeNull();
              expect(actual).toEqual(expected)
          });
      });
  }));

  it('#isCachedTimestampValid should return true when valid cached timestamp', () => {
      // given
      let expected = true;
      localStorage.setItem(localTimestampKey, '1535515');
      spyOn(momentService, 'getUnixTimeInSeconds').and.returnValue(1535515);
      
      // when
      let actual = underTest.isCachedTimestampValid();
      
      // then
      assert(actual, expected);
  });

  it('#isCachedTimestampValid should return false when invalid cached timestamp', () => {
      // given
      let expected = false;
      localStorage.setItem(localTimestampKey, '1535510');
      spyOn(momentService, 'getUnixTimeInSeconds').and.returnValue(1535515);
      
      // when
      let actual = underTest.isCachedTimestampValid();
      
      // then
      assert(actual, expected);
  });

  it('#encodeSignatureString could return correct signature when called', async(() => {
      // given
      let userUid = 'userUid';
      let timestamp = '1535515';
      let jwtHeaderPayloadBase64 = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyVWlkIiwiaWF0IjoxNTM1NTE1fQ';
      let expected = jwtHeaderPayloadBase64 + '.t+6hXqYRnTc_IoyYG9aMuUDosmVXNXaZAeiTNEJKKOk';
      let uint8Array = new Uint8Array([97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101]);
      
      // when
      crypto.subtle.importKey(
          subtleCrypto.importKeyForSign.format,
          uint8Array,
          {
              name: algorithmName,
              hash: {
                  name: hashName
              }
          },
          false,
          subtleCrypto.importKeyForSign.usages
      ).then(( cryptoKey: CryptoKey ) => {
          underTest.encodeSignatureString(userUid, cryptoKey, timestamp)
              .then(actual => {
              // then
              assert(actual, expected);
          });
      });
  }));

  it('#generateToken should return correct token when valid cached timestamp', async(() => {
      // given
      let userUid = 'userUid';
      let expected = [ 'expected' ];
      spyOn(underTest, 'saveMomentOfGettingApiTimestamp');
      spyOn(underTest, 'saveApiTimestamp');
      spyOn(underTest, 'isCachedTimestampValid').and.returnValue(true);
      spyOn(underTest, 'encodeSignatureString').and.returnValue(Promise.all(expected));

      // when
      getCryptoKey().then((cryptoKey: CryptoKey) => {
          underTest.generateToken(userUid, cryptoKey).then(actual => {
              // then
              expect(actual).not.toBeNull();
              expect(actual).toEqual(expected);
              expect(underTest.saveMomentOfGettingApiTimestamp).not.toHaveBeenCalled();
              expect(underTest.saveApiTimestamp).not.toHaveBeenCalled();
          });
      });
  }));

  it('#generateToken should return correct token and set cached timestamp when invalid cache timestamp', async(() => {
      // given
      let userUid = 'userUid';
      let expected = [ 'expected' ];
      spyOn(underTest, 'isCachedTimestampValid').and.returnValue(false);
      spyOn(underTest, 'saveMomentOfGettingApiTimestamp');
      spyOn(underTest, 'saveApiTimestamp')
      spyOn(underTest, 'encodeSignatureString').and.returnValue(Promise.all(expected));

      // when
      getCryptoKey().then((cryptoKey: CryptoKey) => {
          underTest.generateToken(userUid, cryptoKey).then(actual => {
              // then
              expect(actual).not.toBeNull();
              expect(actual).toEqual(expected);
              expect(underTest.saveMomentOfGettingApiTimestamp).toHaveBeenCalled();
              expect(underTest.saveApiTimestamp).toHaveBeenCalled();
          });
      });
  }));

  it('#generateAuthorizationHeader should return correct header when called', async(() => {
      // given
      let token = [ 'token' ];
      spyOn(underTest, 'generateCryptoKey').and.returnValue(getCryptoKey());
      spyOn(underTest, 'generateToken').and.returnValue(token);

      // when
      let actual = underTest.generateAuthorizationHeader();
      
      // then
      expect(actual).not.toBeNull();
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          let headerValue = value.get('Authorization');
          expect(headerValue).toBe('Bearer token');
          expect(underTest.generateCryptoKey).toHaveBeenCalled();
          expect(underTest.generateToken).toHaveBeenCalled();
      });
  }));

  it('#generateRequestOptions should return correct request options when called', async(() => {
      // given
      let token = [ 'token' ];
      spyOn(underTest, 'generateCryptoKey').and.returnValue(getCryptoKey());
      spyOn(underTest, 'generateToken').and.returnValue(token);

      // when
      let actual = underTest.generateRequestOptions();

      // then
      expect(actual).not.toBeNull();
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          let headers = value.headers;
          let headerValue = headers.get('Authorization');
          expect(headerValue).toBe('Bearer token');
          expect(underTest.generateCryptoKey).toHaveBeenCalled();
          expect(underTest.generateToken).toHaveBeenCalled();
      });
  }));
});

function assert(actual: any, expected: any) {
    expect(actual).not.toBeNull();
    expect(actual).toBe(expected);
}

function getCryptoKey(): PromiseLike<CryptoKey> {
    let uint8Array = new Uint8Array([97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101]);
    return crypto.subtle.importKey(
            subtleCrypto.importKeyForSign.format,
            uint8Array,
            {
                name: 'HMAC',
                hash: {
                    name: subtleCrypto.digest.algorithm.sha256
                }
            },
            false,
            subtleCrypto.importKeyForSign.usages
        );
}