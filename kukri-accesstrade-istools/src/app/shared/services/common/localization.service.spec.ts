import { TestBed, inject } from '@angular/core/testing';
import { LocalizationService } from './localization.service';
import { TranslateService } from "ng2-translate";
import { availableLanguages, localStorageName, languageCodeSeparator } from "../../constants/";
import { LocalStorageService } from "./local-storage.service";
import { Observable } from 'rxjs';

export class MockTranslateService {
    get(key: string | Array<string>, interpolateParams?: Object): Observable<string | any> {
        return Observable.of(key);
    }
    use(lang: string): Observable<any> {
        return Observable.of(lang);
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
  let mockTranslateService = new MockTranslateService();
  let mockLocalStorageService = new MockLocalStorageService();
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

  it('#localizeMultiple should update given messages when called', () => {
      // given
      let messages: string[] = ['a', 'b', 'c', 'M'];
      spyOn(mockTranslateService, 'get').and.callFake(function(message) {
          if (message == 'a') {
              return Observable.of('z');
          } else if (message == 'b') {
              return Observable.of('y');
          } else if (message == 'c') {
              return Observable.of('x');
          } else {
              return Observable.of(message);
          }
      })

      // when
      underTest.localizeMultiple(messages);

      // then
      expect(messages[0]).toBe('z');
      expect(messages[1]).toBe('y');
      expect(messages[2]).toBe('x');
      expect(messages[3]).toBe('M');
      expect(mockTranslateService.get).toHaveBeenCalledTimes(4);
  });

  it('#localize should return correct message when called', () => {
      // given
      let message: 'accesstrade';
      let expected = 'interspace';
      spyOn(mockTranslateService, 'get').and.returnValue(Observable.of(expected));

      // when
      let actual = underTest.localize(message);

      // then
      expect(actual).toBe(expected);
      expect(mockTranslateService.get).toHaveBeenCalled();
  });

  it('#localizeWithParameters should return correct data when given parameters', (done: DoneFn) => {
      // given
      let localizationString = 'accesstrade';
      let localizationParameters: { [key: string]: string } = {};
      
      let expected = 'interspace';
      spyOn(mockTranslateService, 'get').and.returnValue(Observable.of(expected));
      
      // when
      let actualObservable = underTest.localizeWithParameters(localizationString, localizationParameters);
      
      // then
      expect(actualObservable).not.toBeNull();
      actualObservable.subscribe(actual => {
          expect(actual).toBe(expected);
          done();
      });
  });

  it('#setLanguage should call correct methods when called', () => {
      // given
      let toLanguage = 'JP';
      spyOn(mockLocalStorageService, 'setItem');
      spyOn(mockTranslateService, 'use');

      // when
      underTest.setLanguage(toLanguage);

      // then
      expect(mockLocalStorageService.setItem).toHaveBeenCalledWith(locale, toLanguage);
      expect(mockTranslateService.use).toHaveBeenCalledWith(toLanguage);
  });

  it('#init should call not setItem of localStoreageService when language code is not null', () => {
      // given
      let languageCode = 'jp';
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

  it('#init should call setItem of localStoreageService when language code is null', () => {
      // given
      let languageCode = 'en';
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

  it('#getCurrentLanguageName should return correct language name when language code from default', () => {
      // given
      let languageCode = 'ja';
      let expected = '日本語';
      spyOn(mockTranslateService, 'getDefaultLang').and.returnValue(languageCode);
      spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(null);

      // when
      let actual = underTest.getCurrentLanguageName();
      
      // then
      assert(actual, expected);
  });

  it('#getCurrentLanguageName should return correct language name when language code from localStorage', () => {
      // given
      let languageCode = 'en';
      let expected = 'English';
      spyOn(mockTranslateService, 'getDefaultLang');
      spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(languageCode);

      // when
      let actual = underTest.getCurrentLanguageName();

      // then
      assert(actual, expected);
      expect(mockTranslateService.getDefaultLang).not.toHaveBeenCalled();
  });
});

function assert(actual: any, expected: any) {
    expect(actual).not.toBeNull();
    expect(actual).toBe(expected);
}