import { TestBed, inject, async,  } from '@angular/core/testing';
import { MockBackend, MockConnection } from '@angular/http/testing';
import { AuthService } from "./auth.service";
import { StringService } from './string.service';
import { ApiService } from './api.service';
import { Router } from '@angular/router';
import { Http, RequestOptions, Response, ResponseOptions, Headers, BaseRequestOptions, 
    ResponseType } from '@angular/http'
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx' ;
import { ErrorObservable } from 'rxjs/observable/ErrorObservable';

export class MockApiService {}

describe('AuthService Test', () => {
  const accountId: string = 'accountId'; 
  const userUid: string = 'userUid';
  const secretKey: string = 'secretKey';
    
  let underTest: AuthService;
  let mockApiService: MockApiService;
  let stringService: StringService;
  let http: Http;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ AuthService,
                 BaseRequestOptions,
                 MockBackend,
                 {
                     provide: Http, useFactory: ( backend, options ) => {
                         return new Http( backend, options );
                     }, deps: [ MockBackend, BaseRequestOptions ]
                 },
                 StringService,
                 { provide: ApiService, useValue: mockApiService }
                 ]
     });
  });

  beforeEach(inject([AuthService, Http, StringService], (
          authService: AuthService,
          httpInjection: Http,
          stringServiceInjection: StringService
          ) => {
      http = httpInjection;
      stringService = stringServiceInjection;
      underTest = authService;
  }));

  afterEach(() => {
      localStorage.clear();
  });
  
  it('#signIn should return correct authenticate when called', async (() => {
      // given
      let id = 'id';
      let password = 'password';
      let hashMd5 = 'hashMd5';
      let hashSha256 = 'hashSha256';
      let authenticate = 'authenticate';
      spyOn(stringService, 'hashSha256').and.returnValue(Observable.of(hashSha256));
      spyOn(stringService, 'hashMd5').and.returnValue(hashMd5);
      spyOn(underTest, 'authenticate').and.returnValue(Observable.of(authenticate));

      // when
      let actual = underTest.signIn(id, password);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value).toBe(authenticate);
          expect(stringService.hashMd5).toHaveBeenCalledWith(password);
          expect(stringService.hashSha256).toHaveBeenCalledWith(id + ':' + hashMd5);
          expect(underTest.authenticate).toHaveBeenCalledWith(id, hashSha256);
      });
  }));

  it('#authenticate should return correct authenticate when called', async(() => {
      // given
      let id = 'id';
      let authorization = 'authorization';
      let responseMock: Response = new Response( new ResponseOptions() );
      let expectedJson = { accountId: 'ai', userUid: 'uu', secretKey: 'sk' };
      responseMock[ 'json' ] = () => expectedJson;
      spyOn( http, 'get' ).and.returnValue( Observable.of( responseMock ) );

      // when
      let actual = underTest.authenticate(id, authorization);

      // then
      actual.subscribe(value => {
          expect(localStorage.getItem(accountId)).toBe('ai');
          expect(localStorage.getItem(userUid)).toBe('uu');
          expect(localStorage.getItem(secretKey)).toBe('sk');
      });
  }));

  it('#authenticate should handle error when occurred problem', () => {
      // given
      let id = 'id';
      let authorization = 'authorization';
      let responseMock: Response = new Response( new ResponseOptions() );
      spyOn(http, 'get').and.returnValue(ErrorObservable.of(responseMock));

      // when
      let actual = underTest.authenticate(id, authorization);

      // then
      try {
          actual.subscribe();
          fail();
      } catch (error) {
          expect(error).toBeNull();
      }
  });

  it('#isSignedIn should return true when target localStorage is not empty', () => {
      // given
      let expected = true;
      localStorage.setItem(accountId, 'ai');
      localStorage.setItem(userUid, 'uu');
      localStorage.setItem(secretKey, 'sk');
      
      // when
      let actual = underTest.isSignedIn();
      
      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#isSignedIn should return false when accountId is empty', () => {
      // given
      let expected = false;
      localStorage.setItem(userUid, 'uu');
      localStorage.setItem(secretKey, 'sk');
      
      // when
      let actual = underTest.isSignedIn();
      
      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#isSignedIn should return false when accountId is empty', () => {
      // given
      let expected = false;
      localStorage.setItem(accountId, 'ai');
      localStorage.setItem(secretKey, 'sk');
      
      // when
      let actual = underTest.isSignedIn();
      
      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#isSignedIn should return false when accountId is empty', () => {
      // given
      let expected = false;
      localStorage.setItem(accountId, 'ai');
      localStorage.setItem(userUid, 'uu');
      
      // when
      let actual = underTest.isSignedIn();
      
      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });
});
