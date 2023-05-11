import { CreativeService, CustomCreative, LocalizationService, SiteService } from '../../../../app';
import { CustomCreativeComponent } from '../../../../app/dashboard/sites/custom-creative/custom-creative.component';
import { inject, TestBed } from '@angular/core/testing';
import { HttpEventType } from '@angular/common/http';
import { Observable, of } from 'rxjs';

class MockSiteService {

}

class MockCreativeService {
    generateCustomCreatives(): Observable<any> {
        return null;
    }
}

class MockLocalizationService {
}

describe( 'CustomCreativeComponent Test', () => {
    let underTest: CustomCreativeComponent;
    const mockSiteService = new MockSiteService();
    const mockCreativeService = new MockCreativeService();
    const customCreatives = Array( new CustomCreative() );
    const mockLocalizationService =  new MockLocalizationService()

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: LocalizationService, useValue: mockLocalizationService },
            ]
        } );
    } );

    beforeEach( inject( [SiteService, CreativeService],
        (
            siteService: SiteService,
            creativeService: CreativeService,
            localizationService: LocalizationService,
        ) => {
            underTest = new CustomCreativeComponent( siteService, creativeService, localizationService );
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
        underTest.fileName = 'test';
        const event = { type: HttpEventType.Response, body: customCreatives };
        spyOn( mockCreativeService, 'generateCustomCreatives' ).and.returnValue( of( event ) );

        // when
        underTest.generate( data );

        // then
        expect( underTest.customCreatives ).toEqual( customCreatives );
        expect( mockCreativeService.generateCustomCreatives ).toHaveBeenCalled();
    } );
} );
