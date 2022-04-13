import { TestBed, inject } from '@angular/core/testing';
import { LocalizationService, LocalStorageService } from '../../../../app';
import { TranslateService } from '@ngx-translate/core';
import { Assert } from '../../../assert';
import { Observable, of } from 'rxjs';

export class MockTranslateService {
    get(key: string | Array<string>, interpolateParams?: Object): Observable<string | any> {
        return of(key);
    }
    use(lang: string): Observable<any> {
        return of(lang);
    }
    getDefaultLang(): string {
        return 'jp';
    }
}

export class MockLocalStorageService {
    setItem( key: string, value: any ): void {};
    getStringItem( key: string ): string | null {
        return '';
    }
}

describe('LocalizationService Test', () => {
  let underTest: LocalizationService;
  const mockTranslateService = new MockTranslateService();
  const mockLocalStorageService = new MockLocalStorageService();
  const locale = 'locale';

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [LocalizationService,
             { provide: TranslateService, useValue: mockTranslateService },
             { provide: LocalStorageService, useValue: mockLocalStorageService }]
     });
  });

  beforeEach(inject([LocalizationService], (localizationService: LocalizationService) => {
      underTest = localizationService;
  }));

    afterEach(() => {
        TestBed.resetTestingModule();
    });

  it('Method localizeMultiple SHOULD update given messages WHEN called', () => {
      // given
      const messages: string[] = ['a', 'b', 'c', 'M'];
      spyOn(mockTranslateService, 'get').and.callFake(function(message) {
          if (message === 'a') {
              return of('z');
          } else if (message === 'b') {
              return of('y');
          } else if (message === 'c') {
              return of('x');
          } else {
              return of(message);
          }
      });

      // when
      underTest.localizeMultiple(messages);

      // then
      expect(messages[0]).toBe('z');
      expect(messages[1]).toBe('y');
      expect(messages[2]).toBe('x');
      expect(messages[3]).toBe('M');
      expect(mockTranslateService.get).toHaveBeenCalledTimes(4);
  });

  it('Method localize SHOULD return correct message WHEN called', () => {
      // given
      const message = 'accesstrade';
      const expected = 'interspace';
      spyOn(mockTranslateService, 'get').and.returnValue(of(expected));

      // when
      const actual = underTest.localize(message);

      // then
      expect(actual).toBe(expected);
      expect(mockTranslateService.get).toHaveBeenCalled();
  });

  it('Method localizeWithParameters SHOULD return correct data WHEN given parameters', (done: DoneFn) => {
      // given
      const localizationString = 'accesstrade';
      const localizationParameters: { [key: string]: string } = {};
      const expected = 'interspace';
      spyOn(mockTranslateService, 'get').and.returnValue(of(expected));

      // when
      const actualObservable = underTest.localizeWithParameters(localizationString, localizationParameters);

      // then
      expect(actualObservable).not.toBeNull();
      actualObservable.subscribe(actual => {
          expect(actual).toBe(expected);
          done();
      });
  });

  it('Method setLanguage SHOULD call correct methods WHEN called', () => {
      // given
      const toLanguage = 'JP';
      spyOn(mockLocalStorageService, 'setItem');
      spyOn(mockTranslateService, 'use');

      // when
      underTest.setLanguage(toLanguage);

      // then
      expect(mockLocalStorageService.setItem).toHaveBeenCalledWith(locale, toLanguage);
      expect(mockTranslateService.use).toHaveBeenCalledWith(toLanguage);
  });

  it('Method init SHOULD call not setItem of localStoreageService WHEN language code is not null', () => {
      // given
      const languageCode = 'jp';
      spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(languageCode);
      spyOn(mockLocalStorageService, 'setItem');
      spyOn(mockTranslateService, 'use');

      // when
      underTest.init();

      // then
      expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith(locale);
      expect(mockLocalStorageService.setItem).not.toHaveBeenCalled();
      expect(mockTranslateService.use).toHaveBeenCalledWith(languageCode);
  });

  it('Method init SHOULD call setItem of localStoreageService WHEN language code is null', () => {
      // given
      const languageCode = 'en';
      spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(null);
      spyOn(mockLocalStorageService, 'setItem');
      spyOn(mockTranslateService, 'use');
      spyOn(underTest, 'getLanguageCode').and.returnValue(languageCode);

      // when
      underTest.init();

      // then
      expect(mockLocalStorageService.getStringItem).toHaveBeenCalled();
      expect(mockLocalStorageService.setItem).toHaveBeenCalledWith(locale, languageCode);
      expect(mockTranslateService.use).toHaveBeenCalledWith(languageCode);
  });

  it('Method getCurrentLanguageName SHOULD return correct language name WHEN language code from default', () => {
      // given
      const languageCode = 'ja';
      const expected = '日本語';
      spyOn(mockTranslateService, 'getDefaultLang').and.returnValue(languageCode);
      spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(null);

      // when
      const actual = underTest.getCurrentLanguageName();

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getCurrentLanguageName SHOULD return correct language name WHEN language code from localStorage', () => {
      // given
      const languageCode = 'en';
      const expected = 'English';
      spyOn(mockTranslateService, 'getDefaultLang');
      spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(languageCode);

      // when
      const actual = underTest.getCurrentLanguageName();

      // then
      Assert.assertSame(expected, actual);
      expect(mockTranslateService.getDefaultLang).not.toHaveBeenCalled();
  });
});
