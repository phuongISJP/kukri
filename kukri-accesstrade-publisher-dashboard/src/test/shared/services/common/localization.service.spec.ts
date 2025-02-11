import { inject, TestBed } from '@angular/core/testing';
import { LocalizationService, LocalStorageService } from '../../../../app';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';

export class MockTranslateService {
    use( lang: string ): Observable<any> {
        return null;
    }
}

export class MockLocalStorageService {
    setItem( key: string, value: any ): void { };
    getStringItem( key: string ): string | null {
        return null;
    }
}

describe( 'LocalizationService Test', () => {
    let underTest: LocalizationService;
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService = new MockLocalStorageService();
    const locale: string = 'locale';
    const defaultLanguageCode: string = 'en';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [LocalizationService,
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }]
        } );
    } );

    beforeEach( inject( [TranslateService, LocalStorageService], ( translateService: TranslateService, localStorageService: LocalStorageService ) => {
        underTest = new LocalizationService( translateService, localStorageService );
    } ) );

    it( 'Method init SHOULD call correct methods WHEN called', () => {
        // given
        const languageCode: string = 'vi';
        spyOn( underTest, 'setSupportedLanguageIfNecessary' );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( languageCode );
        spyOn( mockTranslateService, 'use' );

        // when
        underTest.init();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( underTest.setSupportedLanguageIfNecessary ).toHaveBeenCalled();
        expect( mockTranslateService.use ).toHaveBeenCalledWith( languageCode );
    } );

    it( 'Method setSupportedLanguageIfNecessary SHOULD not call setItem of localStorageService WHEN locale have supported language code', () => {
        // given
        const languageCode: string = 'ja';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( languageCode );
        spyOn( mockLocalStorageService, 'setItem' );
        spyOn( underTest, 'getBrowserLanguage' );

        // when
        underTest.setSupportedLanguageIfNecessary();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( mockLocalStorageService.setItem ).not.toHaveBeenCalled();
        expect( underTest.getBrowserLanguage ).not.toHaveBeenCalled();
    } );

    it( 'Method setSupportedLanguageIfNecessary SHOULD call setItem of localStorageService for default language code WHEN locale have other than supported language code', () => {
        // given
        const languageCode: string = 'uk';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( languageCode );
        spyOn( mockLocalStorageService, 'setItem' );
        spyOn( underTest, 'getBrowserLanguage' );

        // when
        underTest.setSupportedLanguageIfNecessary();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( locale, defaultLanguageCode );
        expect( underTest.getBrowserLanguage ).not.toHaveBeenCalled();
    } );

    it( 'Method setSupportedLanguageIfNecessary SHOULD call setItem of localStorageService WHEN locale does not have language code and navigator have supported language code', () => {
        // given
        const languageCode: string = 'vi';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( null );
        spyOn( mockLocalStorageService, 'setItem' );
        spyOn( underTest, 'getBrowserLanguage' ).and.returnValue( languageCode );

        // when
        underTest.setSupportedLanguageIfNecessary();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( locale, languageCode );
        expect( underTest.getBrowserLanguage ).toHaveBeenCalled();
    } );

    it( 'Method setSupportedLanguageIfNecessary SHOULD call setItem of localStorageService WHEN locale does not have language code and navigator also does not have supported language code', () => {
        // given
        const languageCode: string = 'vn';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( null );
        spyOn( mockLocalStorageService, 'setItem' );
        spyOn( underTest, 'getBrowserLanguage' ).and.returnValue( languageCode );

        // when
        underTest.setSupportedLanguageIfNecessary();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( locale, defaultLanguageCode );
        expect( underTest.getBrowserLanguage ).toHaveBeenCalled();
    } );
} );
