import { TestBed, inject, async,  } from '@angular/core/testing';
import { MockBackend, MockConnection } from '@angular/http/testing';
import { ApiService, StringService, JwtService, FileService } from "../../../../app";
import { Router } from '@angular/router';
import { Http, RequestOptions, Response, ResponseOptions, Headers, BaseRequestOptions, 
    ResponseType } from '@angular/http'
import { Observable } from 'rxjs';
import 'rxjs/add/operator/map';
import 'rxjs/Rx' ;
import { ErrorObservable } from 'rxjs/observable/ErrorObservable';

class MockError extends Response implements Error {
    name:any
    message:any
}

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
  let mockBackend: MockBackend;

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

  beforeEach(inject([ApiService, FileService, Http, StringService, MockBackend], (
          apiService: ApiService,
          fileServiceInjection: FileService,
          httpInjection: Http,
          stringServiceInjection: StringService,
          mockBackendInjection: MockBackend
          ) => {
      http = httpInjection;
      stringService = stringServiceInjection;
      fileService = fileServiceInjection;
      mockBackend = mockBackendInjection;
      underTest = apiService;
  }));

  
  it('Method getData SHOULD return correct data WHEN no error occurs', () => {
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

  it('Method getData SHOULD call handle error WHEN error occurs', async(() => {
      //given
      let path = '/path';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'get').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.getData(path).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.get).toHaveBeenCalledWith('http://localhost:8338/path', requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  } ));

  it('Method getBinaryFileData SHOULD call downloadBinaryFile WHEN no error occurs', () => {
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

  it('Method getBinaryFileData SHOULD call downloadBinaryFile WHEN error occurs', () => {
      // given
      let path = '/path';
      let fileName = 'fileName';
      let fileType = 'fileType';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'get').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});
      spyOn(fileService, 'downloadBinaryFile').and.returnValue('test');

      // when
      underTest.getBinaryFileData(path, fileName, fileType).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.get).toHaveBeenCalledWith('http://localhost:8338/path', requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
      expect(fileService.downloadBinaryFile).not.toHaveBeenCalled();
  });

  it('Method postDataAndExtractData SHOULD return correct data WHEN no error occurs', () => {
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

  it('Method postDataAndExtractData SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'post').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.postDataAndExtractData(path, data).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.post).toHaveBeenCalledWith('http://localhost:8338/path', JSON.stringify(data), requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  });

  it('Method postDataAndExtractDataWithStatus SHOULD return correct data WHEN no error occurs', () => {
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

  it('Method postDataAndExtractDataWithStatus SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      let responseMock: Response = new Response(new ResponseOptions());
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'post').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.postDataAndExtractDataWithStatus(path, data).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.post).toHaveBeenCalledWith('http://localhost:8338/path', JSON.stringify(data), requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  });
  
  it('Method postDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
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

  it('Method postDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'post').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.postDataAndExtractResult(path, data).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.post).toHaveBeenCalledWith('http://localhost:8338/path', JSON.stringify(data), requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  });
  
  it('Method postDataAndGetResponseStatus SHOULD return correct data WHEN no error occurs', () => {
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

  it('Method postDataAndGetResponseStatus SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'post').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.postDataAndGetResponseStatus(path, data).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.post).toHaveBeenCalledWith('http://localhost:8338/path', JSON.stringify(data), requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  });

  it('Method putDataAndExtractData SHOULD return correct data WHEN no error occurs', () => {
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
  
  it('Method putDataAndExtractData SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'put').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.putDataAndExtractData(path, data).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.put).toHaveBeenCalledWith('http://localhost:8338/path', JSON.stringify(data), requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  });
  
  it('Method putDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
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

  it('Method putDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'put').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.putDataAndExtractResult(path, data).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.put).toHaveBeenCalledWith('http://localhost:8338/path', JSON.stringify(data), requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  });

  it('Method putFormDataAndExtractResult SHOULD return correct data WHEN no error occurs', () => {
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
  
  it('Method putFormDataAndExtractResult SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let formData = new FormData();
      let headerList: Headers = new Headers();
      headerList.append( 'Authorization', 'Bearer token' );
      spyOn(mockJwtService, 'generateAuthorizationHeader').and.returnValue(Observable.of(headerList));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'put').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.putFormDataAndExtractResult(path, formData).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.put).toHaveBeenCalledWith('http://localhost:8338/path', formData, new RequestOptions({headers: headerList}));
      expect(underTest.handleError).toHaveBeenCalled();
  });
  
  it('Method deleteData SHOULD return correct data WHEN no error occurs', () => {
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
  
  it('Method deleteData SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let data = 'data';
      let requestOptions = new RequestOptions();
      spyOn(mockJwtService, 'generateRequestOptions').and.returnValue(Observable.of(requestOptions));
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'delete').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});

      // when
      underTest.deleteData(path).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.delete).toHaveBeenCalledWith('http://localhost:8338/path', requestOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  });
  
  it('Method postDataAndExtractResultWithoutJwt SHOULD return correct data WHEN no error occurs', () => {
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
  
  it('Method postDataAndExtractResultWithoutJwt SHOULD return correct data WHEN error occurs', () => {
      // given
      let path = '/path';
      let formData = new FormData();
      let headerList: Headers = new Headers();
      headerList.append('Content-Type', 'application/json');
      let responseOptions = new ResponseOptions({headers: headerList})
      mockBackend.connections.subscribe(connection => {
          connection.mockError(new Error);
      });
      spyOn(http, 'post').and.callThrough();
      spyOn(underTest, 'handleError').and.returnValue({});
      spyOn(underTest, 'generateRequestOptions').and.returnValue(responseOptions);

      // when
      underTest.postDataAndExtractResultWithoutJwt(path, formData).subscribe(
          actual => {}, error => {}
      );

      // then
      expect(http.post).toHaveBeenCalledWith('http://localhost:8338/path', JSON.stringify(formData), responseOptions);
      expect(underTest.handleError).toHaveBeenCalled();
  });
  
  it('Method handleError SHOULD call routerNavigate WHEN response status is 400', () => {
      // given
      let response = new Response(new ResponseOptions());
      response.status = 400;
      spyOn(underTest, 'routerNavigate');

      // when
      underTest.handleError(response);

      // then
      expect(underTest.routerNavigate).toHaveBeenCalled();
  });

  it('Method handleError SHOULD throw response WHEN given error', () => {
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
  
  it('Method handleError SHOULD throw error WHEN given response status is 200', () => {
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
