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
import { HttpEvent, HttpEventType } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';

class MockSiteService {

}

class MockCreativeService {
    currentPageCustomCreatives = new BehaviorSubject( [] );
    currentPageCustomCreatives$ = new Observable();
    generateCustomCreatives(): Observable<any> {
        return null;
    }

    listCustomCreatives(): Observable<any> {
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

    it( 'Method generate SHOULD generate custom creatives and update relevant properties WHEN generate is called', () => {
        // given
        underTest.siteId = 1;
        underTest.campaignId = 2;
        underTest.newCustomCreative = new CustomCreative('creative1');
        underTest.lastedCreativeIds = [];
        underTest.currentPageCustomCreatives = [];
        spyOn(underTest, 'refreshCustomCreatives').and.stub();
        spyOn(mockLocalStorageService, 'setItem').and.stub( );

        const data: CustomCreative = {
            anchorText: "",
            campaignName: "",
            createdOn: "",
            finalUrl: "",
            id: 0,
            imageLink: "",
            imageUrl: "",
            isDisplayCreativeLinks: false,
            isGoogleAdsUrlsVisible: false,
            isQuickLink: false,
            landingUrl: "",
            landingUrls: [],
            name: "",
            preview: "",
            selectedOriginalCreative: undefined,
            subIds: [],
            textLink: "",
            trackingTemplate: "",
            campaignId: 2,
            siteId: 1,
            affiliateLink: 'https://test1.com'
        };
        const event: { type: HttpEventType.Response; body: CustomCreative[] } = {
            type: HttpEventType.Response,
            body: [new CustomCreative('creative1'), new CustomCreative('creative2')]
        };
        spyOn(mockCreativeService, 'generateCustomCreatives').and.returnValue(of(event));

        // when
        underTest.generate( data );

        // then
        expect(underTest.fileName).toBe('Campaign1-' + jasmine.any(String));
        expect(underTest.isVisibleGenerator).toBe(true);
        expect(mockCreativeService.generateCustomCreatives).toHaveBeenCalledWith(underTest.siteId, data.campaignId, data);
        expect(underTest.customCreatives).toEqual([new CustomCreative('creative1'), new CustomCreative('creative2')]);
        expect(underTest.lastedCreativeIds).toEqual([{ creativeId: 'creative1', campaignId: data.campaignId }, { creativeId: 'creative2', campaignId: data.campaignId }]);
        expect(underTest.currentPageCustomCreatives).toEqual([new CustomCreative('creative1'), new CustomCreative('creative2')]);
        expect(mockLocalStorageService.setItem).toHaveBeenCalledWith('CREATIVE_IDS_KEY', JSON.stringify(underTest.lastedCreativeIds));
        expect(underTest.refreshCustomCreatives).toHaveBeenCalledWith(underTest.campaignId);
    } );
} );
