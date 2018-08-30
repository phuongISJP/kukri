import { TestBed, inject, async,  } from '@angular/core/testing';
import { MockBackend, MockConnection } from '@angular/http/testing';
import { ApiService } from "./api.service";
import { StringService } from './string.service';
import { JwtService } from './jwt.service';
import { FileService } from './file.service';
import { Router } from '@angular/router';
import { Http, RequestOptions, Response, ResponseOptions, Headers, BaseRequestOptions, 
    ResponseType } from '@angular/http'
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx' ;
import { ErrorObservable } from 'rxjs/observable/ErrorObservable';

export class MockJwtService {
    generateRequestOptions(): Observable<RequestOptions> { return null; };
    generateAuthorizationHeader(): Observable<Headers> { return null; };
}
export class MockRouter {}

describe('ApiService Test', () => {
  let underTest: ApiService;
  let mockJwtService = new MockJwtService();
  let stringService: StringService;
  let fileService: FileService;
  let http: Http;
  let mockRouter = new MockRouter();

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ ApiService, FileService, 
                 BaseRequestOptions,
                 MockBackend,
                 {
                     provide: Http, useFactory: ( backend, options ) => {
                         return new Http( backend, options );
                     }, deps: [ MockBackend, BaseRequestOptions ]
                 },
                 StringService,
                 { provide: JwtService, useValue: mockJwtService },
                 { provide: Router, useValue: mockRouter }
                 ]
     });
  });

  beforeEach(inject([ApiService, FileService, Http, StringService], (
          apiService: ApiService,
          fileServiceInjection: FileService,
          httpInjection: Http,
          stringServiceInjection: StringService,
          ) => {
      http = httpInjection;
      stringService = stringServiceInjection;
      fileService = fileServiceInjection
      underTest = apiService;
  }));

  
  it('#getData should return correct data when called', () => {
      // given
      let path = '/path';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      let expectedJson = { json: 'json' };
      responseMock['json'] = () => expectedJson;
      spyOn(http, 'get').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');
      
      // when
      let actual = underTest.getData(path)
      
      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value.json).toBe('json');
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.get).toHaveBeenCalledWith('http://localhost:8338/path', requestOptions);
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });

  it('#getBinaryFileData should call downloadBinaryFile when called', () => {
      // given
      let path = '/path';
      let fileName = 'fileName';
      let fileType = 'fileType';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      spyOn(http, 'get').and.returnValue(Observable.of(responseMock));
      spyOn(fileService, 'downloadBinaryFile').and.returnValue('test');
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.getBinaryFileData(path, fileName, fileType);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value).toBe('test');
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.get).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });

  it('#postDataAndExtractData should return correct data when called', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      let expectedJson = { json: 'json' };
      responseMock['json'] = () => expectedJson;
      spyOn(http, 'post').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.postDataAndExtractData(path, data);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value.json).toBe('json');
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.post).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });

  it('#postDataAndExtractDataWithStatus should return correct data when called', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      let expectedJson = { json: 'json' };
      responseMock['json'] = () => expectedJson;
      responseMock['status'] = 200;
      spyOn(http, 'post').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.postDataAndExtractDataWithStatus(path, data);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value.data.json).toBe('json');
          expect(value.isStatusOk).toBe(true);
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.post).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });

  it('#postDataAndExtractResult should return correct data when called', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      responseMock['status'] = 200;
      spyOn(http, 'post').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.postDataAndExtractResult(path, data);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value).toBe(true);
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.post).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });

  it('#postDataAndGetResponseStatus should return correct data when called', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      responseMock['status'] = 200;
      spyOn(http, 'post').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.postDataAndGetResponseStatus(path, data);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value).toBe(200);
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.post).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });

  it('#putDataAndExtractData should return correct data when called', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      let expectedJson = { json: 'json' };
      responseMock['json'] = () => expectedJson;
      spyOn(http, 'put').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.putDataAndExtractData(path, data);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value.json).toBe('json');
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.put).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });
  
  it('#putDataAndExtractResult should return correct data when called', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      responseMock['status'] = 200;
      spyOn(http, 'put').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.putDataAndExtractResult(path, data);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value).toBe(true);
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.put).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });

  it('#putFormDataAndExtractResult should return correct data when called', () => {
      // given
      let path = '/path';
      let formData = new FormData();
      let headerList: Headers = new Headers();
      headerList.append( 'Authorization', 'Bearer token' );
      spyOn(mockJwtService, 'generateAuthorizationHeader').and.returnValue(Observable.of(headerList));
      let responseMock: Response = new Response(new ResponseOptions());
      responseMock['status'] = 200;
      spyOn(http, 'put').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.putFormDataAndExtractResult(path, formData);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value).toBe(true);
          expect(mockJwtService.generateAuthorizationHeader).toHaveBeenCalled();
          expect(http.put).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });
  
  it('#deleteData should return correct data when called', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      responseMock['status'] = 200;
      spyOn(http, 'delete').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.deleteData(path);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value).toBe(true);
          expect(mockJwtService.generateRequestOptions).toHaveBeenCalled();
          expect(http.delete).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });
  
  it('#postDataAndExtractResultWithoutJwt should return correct data when called', () => {
      // given
      let path = '/path';
      let formData = new FormData();
      let responseMock: Response = new Response(new ResponseOptions());
      responseMock['status'] = 200;
      spyOn(http, 'post').and.returnValue(Observable.of(responseMock));
      spyOn(underTest, 'generateRequestOptions')
      spyOn(underTest, 'handleError');

      // when
      let actual = underTest.postDataAndExtractResultWithoutJwt(path, formData);

      // then
      actual.subscribe(value => {
          expect(value).not.toBeNull();
          expect(value).toBe(true);
          expect(http.post).toHaveBeenCalled();
          expect(underTest.handleError).not.toHaveBeenCalled();
      });
  });
  
  it('#handleError should call routerNavigate when response status is 400', () => {
      // given
      let response = new Response(new ResponseOptions());
      response.status = 400;
      spyOn(underTest, 'routerNavigate');

      // when
      underTest.handleError(response);

      // then
      expect(underTest.routerNavigate).toHaveBeenCalled();
  });

  it('#handleError should throw response when given error', () => {
      // given
      let error = new Error();
      error.stack = 'stack';
      spyOn(underTest, 'routerNavigate');

      // when
      let actual = underTest.handleError(error);
      
      // then
      try {
          actual.subscribe();
          fail();
      } catch (e) {
          expect(e).toEqual(error);
          expect(underTest.routerNavigate).not.toHaveBeenCalled();
      }
  });
  
  it('#handleError should throw error when given response status is 200', () => {
      // given
      let response = new Response(new ResponseOptions());
      response.status = 200;
      spyOn(underTest, 'routerNavigate');

      // when
      let actual = underTest.handleError(response);
      
      // then
      try {
          actual.subscribe();
          fail();
      } catch (e) {
          expect(e).toEqual(new Error("Error from Server"));
      }
  });
});
