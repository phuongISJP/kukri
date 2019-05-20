import { inject, TestBed } from '@angular/core/testing';
import { LanguageSwitchComponent } from "../../../../app/shared/components/";
import {
    AuthService,
    CountryService,
    LocalizationService
} from "../../../../app/shared/services";
import { Item } from "../../../../app/shared/";
import { availableLanguages } from "../../../../app/shared/constants/";
import { Observable } from "rxjs/Observable";

class MockLocalizationService {

    getCurrentLanguageName() {
        return "";
    }
}

class MockCountryService {

    getPublisherCountryCode(): Observable<string> {
        return Observable.of( "" )
    }
}

class MockAuthService {
    isSignedIn() {
        return false;
    }
}

describe( "LanguageSwitchComponent Test", () => {

    let underTest: LanguageSwitchComponent;
    const mockLocalizationService = new MockLocalizationService();
    const mockCountryService = new MockCountryService();
    const mockAuthService = new MockAuthService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: AuthService, useValue: mockAuthService }
            ]
        } );
    } );

    beforeEach( inject( [ LocalizationService, CountryService, AuthService ],
        ( localizationService: LocalizationService, countryService: CountryService, authService: AuthService ) => {
            underTest = new LanguageSwitchComponent( localizationService, countryService, authService );
        } ) );

    it( "Method ngOnInit SHOULD call correct method WHEN called", () => {
        // given
        let expectedCurrentLanguageName: string = "EN";
        spyOn( underTest, 'loadAvailableLanguage' ).and.stub();
        spyOn( mockLocalizationService, 'getCurrentLanguageName' ).and.returnValue( "EN" );

        // when
        underTest.ngOnInit();

        // then
        expect( expectedCurrentLanguageName ).toBe( underTest.currentLanguageName );
        expect( underTest.loadAvailableLanguage ).toHaveBeenCalled();
    } );

    it( "Method loadAvailableLanguage SHOULD set correct availableLanguage WHEN user is not logged in", () => {
        // given
        spyOn( mockAuthService, 'isSignedIn' ).and.returnValue( false );

        // when
        underTest.loadAvailableLanguage();

        // then
        expect(underTest.availableLanguages.length).toBe(5);
        assertFields( underTest.availableLanguages[ 0 ], availableLanguages[ 0 ] );
        assertFields( underTest.availableLanguages[ 1 ], availableLanguages[ 1 ] );
        assertFields( underTest.availableLanguages[ 2 ], availableLanguages[ 2 ] );
        assertFields( underTest.availableLanguages[ 3 ], availableLanguages[ 3 ] );
        assertFields( underTest.availableLanguages[ 4 ], availableLanguages[ 4 ] );
    } );

    it( "Method loadAvailableLanguage SHOULD set correct availableLanguage WHEN logged in user is from Malaysia", () => {
        // given
        spyOn( mockAuthService, 'isSignedIn' ).and.returnValue( true );
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( "MY" ) );
        underTest.availableLanguagesByCountry = {
            "ID": [
                { "name": "id", "value": "Indonesia" }
            ],
            "SG": [
                { "name": "sg", "value": "Singapore" }
            ],
            "MY": [
                { "name": "en", "value": "English" }
            ]
        };

        // when
        underTest.loadAvailableLanguage();

        // then
        expect(underTest.availableLanguages.length).toBe(1);
        assertFields( underTest.availableLanguages[ 0 ], underTest.availableLanguagesByCountry[ "MY" ][ 0 ] );
    } );
} );

function assertFields( actual: Item, expected: Item ) {
    expect( actual.name ).toBe( expected.name );
    expect( actual.value ).toBe( expected.value );
}