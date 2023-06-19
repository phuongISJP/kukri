import {
    CountryService,
    CreativeService,
    CustomCreative,
    LocalizationService,
    LocalStorageService, MomentService,
    SiteService
} from '../../../../app';
import { CustomCreativeComponent } from '../../../../app/dashboard/sites/custom-creative/custom-creative.component';
import { inject, TestBed } from '@angular/core/testing';
import { HttpEventType } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';

class MockSiteService {

}

class MockCreativeService {
    currentPageCustomCreatives = new BehaviorSubject( [] );
    currentPageCustomCreatives$ = this.currentPageCustomCreatives.asObservable();
    generateCustomCreatives(): Observable<any> {
        return null;
    }
}

class MockLocalizationService {
}

class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return null;
    }

    setItem( name, value ) {
    }
}

class MockMomentService {

}
class MockCountryService {
}

describe( 'CustomCreativeComponent Test', () => {
    let underTest: CustomCreativeComponent;
    const mockSiteService = new MockSiteService();
    const mockCreativeService = new MockCreativeService();
    const customCreatives = Array( new CustomCreative() );
    const mockLocalizationService =  new MockLocalizationService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: MomentService, useValue: mockMomentService},
                { provide: CountryService, useValue: mockCountryService },
            ]
        } );
    } );

    beforeEach( inject( [SiteService, CreativeService, LocalizationService, LocalStorageService, MomentService, CountryService],
        (
            siteService: SiteService,
            creativeService: CreativeService,
            localizationService: LocalizationService,
            localStorageService: LocalStorageService,
            momentService: MomentService,
            countryService: CountryService,
        ) => {
            underTest = new CustomCreativeComponent( siteService, creativeService, localizationService, localStorageService, momentService, countryService );
        } ) );

    it( 'Method download SHOULD run correctly WHEN called', () => {
        // given
        const customCreative = {
            affiliateLink: 'https://test1.com',
            imageLink: 'https://test2.com',
            finalUrl: 'https://test3.com',
        };
        underTest.customCreatives = Array( new CustomCreative(
            customCreative.finalUrl,
            customCreative.affiliateLink,
            customCreative.imageLink,
        ) );
        spyOn( underTest, 'download' ).and.stub();

        // when
        underTest.download();

        // then
        expect( underTest.download ).toHaveBeenCalled();
    } );

    it( 'Method generate SHOULD generate customCreative WHEN called success', () => {
        // given
        const data: CustomCreative = new CustomCreative(
            'https://test1.com',
            'https://test2.com',
            'https://test3.com',
        );
        const currentPageCustomCreatives = [
            new CustomCreative(
                'https://test4.com',
                'https://test5.com',
                'https://test6.com',
            ),
            new CustomCreative(
                'https://test7.com',
                'https://test8.com',
                'https://test9.com',
            ),
        ];
        underTest.currentPageCustomCreatives = currentPageCustomCreatives;
        underTest.customCreatives = customCreatives;
        const expected = [...customCreatives, ...currentPageCustomCreatives];
        const event = { type: HttpEventType.Response, body: customCreatives };
        spyOn( mockCreativeService, 'generateCustomCreatives' ).and.returnValue( of( event ) );
        spyOn( mockCreativeService.currentPageCustomCreatives, 'next' ).withArgs( expected ).and.stub();

        // when
        underTest.generate( data );

        // then
        expect( underTest.customCreatives ).toEqual( customCreatives );
        expect( mockCreativeService.generateCustomCreatives ).toHaveBeenCalled();
        expect( underTest.currentPageCustomCreatives ).toEqual( expected );
        expect( mockCreativeService.currentPageCustomCreatives.next ).toHaveBeenCalledWith( expected );
    } );
} );
