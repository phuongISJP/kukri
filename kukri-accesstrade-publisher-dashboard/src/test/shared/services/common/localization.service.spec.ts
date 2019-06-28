import { TestBed, inject } from '@angular/core/testing';
import { LocalizationService, LocalStorageService } from '../../../../app';
import { TranslateService } from 'ng2-translate';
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
        spyOn( underTest, 'validateAndSetSupportiveLanguage' );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( languageCode );
        spyOn( mockTranslateService, 'use' );

        // when
        underTest.init();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( underTest.validateAndSetSupportiveLanguage ).toHaveBeenCalled();
        expect( mockTranslateService.use ).toHaveBeenCalledWith( languageCode );
    } );

    it( 'Method validateAndSetSupportiveLanguage SHOULD not call setItem of localStorageService WHEN locale have supportive language code', () => {
        // given
        const languageCode: string = 'ja';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( languageCode );
        spyOn( mockLocalStorageService, 'setItem' );
        spyOn( underTest, 'getLanguageCode' );

        // when
        underTest.validateAndSetSupportiveLanguage();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( mockLocalStorageService.setItem ).not.toHaveBeenCalled();
        expect( underTest.getLanguageCode ).not.toHaveBeenCalled();
    } );

    it( 'Method validateAndSetSupportiveLanguage SHOULD call setItem of localStorageService for default language code WHEN locale have other than supportive language code', () => {
        // given
        const languageCode: string = 'uk';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( languageCode );
        spyOn( mockLocalStorageService, 'setItem' );
        spyOn( underTest, 'getLanguageCode' );

        // when
        underTest.validateAndSetSupportiveLanguage();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( locale, defaultLanguageCode );
        expect( underTest.getLanguageCode ).not.toHaveBeenCalled();
    } );

    it( 'Method validateAndSetSupportiveLanguage SHOULD call setItem of localStorageService WHEN locale does not have language code and navigator have supportive language code', () => {
        // given
        const languageCode: string = 'vi';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( null );
        spyOn( mockLocalStorageService, 'setItem' );
        spyOn( underTest, 'getLanguageCode' ).and.returnValue( languageCode );

        // when
        underTest.validateAndSetSupportiveLanguage();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( locale, languageCode );
        expect( underTest.getLanguageCode ).toHaveBeenCalled();
    } );

    it( 'Method validateAndSetSupportiveLanguage SHOULD call setItem of localStorageService WHEN locale does not have language code and navigator also does not have supportive language code', () => {
        // given
        const languageCode: string = 'vn';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( null );
        spyOn( mockLocalStorageService, 'setItem' );
        spyOn( underTest, 'getLanguageCode' ).and.returnValue( languageCode );

        // when
        underTest.validateAndSetSupportiveLanguage();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalled();
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( locale, defaultLanguageCode );
        expect( underTest.getLanguageCode ).toHaveBeenCalled();
    } );
} );
