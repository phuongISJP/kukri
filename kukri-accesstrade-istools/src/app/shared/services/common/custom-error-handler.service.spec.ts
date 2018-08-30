import { TestBed, inject, async } from '@angular/core/testing';
import { CustomErrorHandlerService } from "./custom-error-handler.service";
import { ApiService, LocalStorageService, LocalizationService } from './';
import { Observable } from 'rxjs';

export class MockApiService {
    postDataAndGetResponseStatus( path: string, data: any ): Observable<number> {
        return Observable.of(400);
    };
}
export class MockLocalizationService {
    localize( message: string ): string {
        return 'localize';
    }
}

describe('CustomErrorHandlerService Test', () => {
  let underTest: CustomErrorHandlerService;
  let localStorageService: LocalStorageService;
  let mockApiService = new MockApiService();
  let mockLocalizationService = new MockLocalizationService();

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ CustomErrorHandlerService, LocalStorageService, 
             { provide: ApiService, useValue: mockApiService },
             { provide: LocalizationService, useValue: mockLocalizationService }
         ]
     });
  });

  beforeEach(inject([CustomErrorHandlerService, LocalStorageService], (
          customErrorHandlerService: CustomErrorHandlerService,
          localStorageServiceInjection: LocalStorageService) => {
      localStorageService = localStorageServiceInjection;
      underTest = customErrorHandlerService;
  }));
  
  afterEach(() => {
      localStorage.clear();
  });

  it('#generateErrorMessage should return correct error message when called', () => {
      // given
      let error = new Error();
      error.stack = 'error stack';
      localStorage.setItem('key', 'data');
      let expected = '[KUKRI ERROR]\nerror stack\nLocation: http://localhost:9876/context.html\nLocalstorage:\n\tkey: data';
      
      // when
      let actual = underTest.generateErrorMessage(error);
      
      // then
      expect(actual).not.toBeNull();
      expect(actual).toBe(expected);
  });

  it('#handleError should call generateErrorMessage when given valid error and is not dev mode', () => {
      // given
      let error = new Error();
      error.stack = 'stack';
      spyOn(underTest, 'isDevMode').and.returnValue(false);
      spyOn(underTest, 'generateErrorMessage').and.returnValue('errorMessage');
      spyOn(underTest, 'generateLogApiResource').and.returnValue(Observable.of(""));
      
      // when
      underTest.handleError(error);
      
      // then
      expect(underTest.generateErrorMessage).toHaveBeenCalled();
  });

  it('#handleError should not call generateErrorMessage when given valid error and is dev mode', () => {
      // given
      let error = new Error();
      error.stack = 'stack';
      spyOn(underTest, 'isDevMode').and.returnValue(true);
      spyOn(underTest, 'generateErrorMessage');
      
      // when
      underTest.handleError(error);
      
      // then
      expect(underTest.generateErrorMessage).not.toHaveBeenCalled();
  });

  it('#handleError should not call generateErrorMessage when given invalid error and is dev mode', () => {
      // given
      let error = new Error();
      spyOn(underTest, 'isDevMode').and.returnValue(true);
      spyOn(underTest, 'generateErrorMessage');
      
      // when
      underTest.handleError(error);
      
      // then
      expect(underTest.generateErrorMessage).not.toHaveBeenCalled();
  });

  it('#handleError should not call generateErrorMessage when given null and is dev mode', () => {
      // given
      spyOn(underTest, 'isDevMode').and.returnValue(true);
      spyOn(underTest, 'generateErrorMessage');
      
      // when
      underTest.handleError(null);
      
      // then
      expect(underTest.generateErrorMessage).not.toHaveBeenCalled();
  });

  it('#generateLogApiResource should set isAppRunning and call alert and reloadApp when called', async(() => {
      // given
      let errorMessage = 'errorMessage';
      spyOn(localStorageService, 'getBooleanItem').and.returnValue(true);
      spyOn(localStorageService, 'setBooleanItem');
      spyOn(underTest, 'alert');
      spyOn(underTest, 'reloadApp');

      // when
      let actual = underTest.generateLogApiResource(errorMessage);

      // then
      actual.subscribe((value) => {
          expect(value).not.toBeNull();
          expect(value).toBe(400);
      });
  }));
});
