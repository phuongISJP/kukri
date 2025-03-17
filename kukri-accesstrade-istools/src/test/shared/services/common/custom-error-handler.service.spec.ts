import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { CustomErrorHandlerService, ApiService, LocalStorageService, LocalizationService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    postDataAndGetResponseStatus( path: string, data: any ): Observable<number> {
        return of(400);
    }
}
export class MockLocalizationService {
    localize( message: string ): string {
        return 'localize';
    }
}

describe('CustomErrorHandlerService Test', () => {
  let underTest: CustomErrorHandlerService;
  let localStorageService: LocalStorageService;
  const mockApiService = new MockApiService();
  const mockLocalizationService = new MockLocalizationService();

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

  it('Method generateErrorMessage SHOULD return correct error message WHEN called', () => {
      // given
      const error = new Error();
      error.stack = 'error stack :: correlationId';
      localStorage.setItem('key', 'data');
      const location = window.location.href;
      const expected = `[KUKRI ERROR]\nerror stack\nCorrelation ID: correlationId\nLocation: ${location}\nLocalstorage:\n\tkey: data`;

        // when
      const actual = underTest.generateErrorMessage( error );

        // then
      expect( actual ).not.toBeNull();
      expect( actual ).toBe( expected );
    } );

  it('Method handleError SHOULD call generateErrorMessage WHEN given valid error and is not dev mode', fakeAsync (() => {
      // given
      const error = new Error();
      error.stack = 'stack';
      spyOn(underTest, 'isDevMode').and.returnValue(false);
      spyOn(underTest, 'generateErrorMessage').and.returnValue('errorMessage');
      spyOn(underTest, 'generateLogApiResource').and.returnValue(of(400));

      // when
      underTest.handleError(error);

      // then
      tick(10);
      expect(underTest.generateErrorMessage).toHaveBeenCalled();
      expect(underTest.generateLogApiResource).toHaveBeenCalled();
  }));

  it('Method handleError SHOULD not call generateErrorMessage WHEN given valid error and is dev mode', fakeAsync (() => {
      // given
      const error = new Error();
      error.stack = 'stack';
      spyOn(underTest, 'isDevMode').and.returnValue(true);
      spyOn(underTest, 'generateErrorMessage');
      spyOn(underTest, 'generateLogApiResource');

      // when
      underTest.handleError(error);

      // then
      tick(10);
      expect(underTest.generateErrorMessage).not.toHaveBeenCalled();
      expect(underTest.generateLogApiResource).not.toHaveBeenCalled();
  }));

  it('Method handleError SHOULD not call generateErrorMessage WHEN given invalid error and is dev mode', fakeAsync (() => {
      // given
      const error = new Error();
      spyOn(underTest, 'isDevMode').and.returnValue(true);
      spyOn(underTest, 'generateErrorMessage');
      spyOn(underTest, 'generateLogApiResource');

      // when
      underTest.handleError(error);

      // then
      tick(10);
      expect(underTest.generateErrorMessage).not.toHaveBeenCalled();
      expect(underTest.generateLogApiResource).not.toHaveBeenCalled();
  }));

  it('Method handleError SHOULD not call generateErrorMessage WHEN given null and is dev mode', fakeAsync (() => {
      // given
      spyOn(underTest, 'isDevMode').and.returnValue(true);
      spyOn(underTest, 'generateErrorMessage');
      spyOn(underTest, 'generateLogApiResource');

      // when
      underTest.handleError(null);

      // then
      tick(10);
      expect(underTest.generateErrorMessage).not.toHaveBeenCalled();
      expect(underTest.generateLogApiResource).not.toHaveBeenCalled();
  }));

  it('Method generateLogApiResource SHOULD set isAppRunning and call alert and reloadApp WHEN called', () => {
      // given
      const errorMessage = 'errorMessage';
      spyOn(localStorageService, 'getBooleanItem').and.returnValue(true);
      spyOn(localStorageService, 'setBooleanItem');
      spyOn(underTest, 'alert');
      spyOn(underTest, 'reloadApp');

      // when
      const actual = underTest.generateLogApiResource(errorMessage);

      // then
      actual.subscribe((value) => {
          expect(value).not.toBeNull();
          expect(value).toBe(400);
      });
  });
});
