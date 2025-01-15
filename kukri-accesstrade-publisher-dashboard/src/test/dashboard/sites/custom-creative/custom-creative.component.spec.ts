import {
    AlertsService,
    CountryService,
    CreativeService,
    CustomCreative,
    CustomCreativeData,
    CustomCreativeLinksSearchCondition,
    LocalizationService,
    LocalStorageService,
    MomentService,
    PagesService,
    SiteService
} from '../../../../app';
import {
    CustomCreativeComponent
} from '../../../../app/dashboard/sites/custom-creative/custom-creative.component';
import { inject, TestBed } from '@angular/core/testing';
import { HttpEventType } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Subscription } from 'rxjs/Subscription';
import { Assert } from '../../../assert';
import { ActivatedRoute, Router } from '@angular/router';

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

class MockCreativeService {
    currentPageCustomCreatives: BehaviorSubject<CustomCreativeData> = new BehaviorSubject<CustomCreativeData>( null );
    currentPageCustomCreatives$: Observable<CustomCreativeData> = this.currentPageCustomCreatives.asObservable();

    generateCustomCreatives(): Observable<any> {
        return null;
    }

    listCustomCreatives( siteId: number, campaignId: number, conditions: any ): Observable<any> {
        return null;
    }
}

class MockLocalizationService {
    localize( key: string ): string {
        return '';
    }
}

class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return null;
    }

    setItem( name, value ) {
    }
}

class MockMomentService {
    addDays( date: any, days: number ): any {}
    getMoment() {
        return null;
    }

    formatDate( momentDate: any, dateFormat: string ): string {
        return null;
    }

    getDateToday(): any {
        return null;
    }

    getDateDaysBefore( days: number ): any {
        return null;
    }

    createDateParameter( date: string, mockZoneId: string ): any {
        return null;
    }
}

class MockCountryService {
    getZoneId(): Observable<string> {
        return Observable.of( '' );
    }
};

class MockRouter {
    navigate( commands: any[], extras?: any ): Promise<boolean> {
        return null;
    }
}
class MockActivatedRoute {
}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockAlertsService {
    showSuccess( message: string ) {

    }
}

describe( 'CustomCreativeComponent Test', () => {
    let underTest: CustomCreativeComponent;
    const mockSiteService = new MockSiteService();
    const mockCreativeService = new MockCreativeService();
    const customCreatives = Array( new CustomCreative() );
    const mockLocalizationService = new MockLocalizationService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockRouter = new MockRouter();
    const mockActiveRoute = new MockActivatedRoute();
    const mockPagesService = new MockPagesService();
    const mockAlertsService = new MockAlertsService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActiveRoute },
                { provide: PagesService, useValue: mockPagesService },
                { provide: AlertsService, useValue: mockAlertsService }
            ]
        } );
    } );

    beforeEach( inject( [SiteService,
            CreativeService,
            LocalizationService,
            LocalStorageService,
            MomentService,
            CountryService,
            Router,
            ActivatedRoute,
            PagesService,
            AlertsService],
        (
            siteService: SiteService,
            creativeService: CreativeService,
            localizationService: LocalizationService,
            localStorageService: LocalStorageService,
            momentService: MomentService,
            countryService: CountryService,
            router: Router,
            activeRoute: ActivatedRoute,
            pagesService: PagesService,
            alertsService: AlertsService
        ) => {
            underTest = new CustomCreativeComponent(
                siteService,
                creativeService,
                localizationService,
                localStorageService,
                momentService,
                countryService,
                router,
                activeRoute,
                pagesService,
                alertsService
                );
            mockPagesService.pageTitle.next( 'Custom Creative' );
        } ) );


    it( 'Method ngOnInit SHOULD work correctly WHEN not occurred error', () => {
        // given
        const siteId = 100;
        underTest.isMultipleCustomCreative = false;
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'getIdFromStorage' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockCreativeService.currentPageCustomCreatives$, 'subscribe' ).and.returnValue( of( customCreatives ) );

        // when
        underTest.ngOnInit();

        // then
        Assert.assertSame( underTest.siteId, siteId );
        Assert.assertSame( underTest.isMultipleCustomCreative, true );
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.getIdFromStorage ).toHaveBeenCalled();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.currentPageCustomCreatives$.subscribe ).toHaveBeenCalled();
    } );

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
        underTest.newCustomCreative = new CustomCreative( 'creative1' );
        underTest.currentPageCustomCreatives = [];
        const mockData: CustomCreative = new CustomCreative( 'creative1' );
        mockData.landingUrls = ['https://test1.com'];
        mockData.campaignId = 2;
        mockData.siteId = 1;
        mockData.name = 'Campaign1';
        const event: { type: HttpEventType.Response; body: CustomCreative[] } = {
            type: HttpEventType.Response,
            body: [new CustomCreative( 'creative1' ), new CustomCreative( 'creative2' )]
        };
        const mockCustomCreatives = [
            new CustomCreative( 'https://subdomain.example1.com', 'https://test1.com/test.jpg' ),
            new CustomCreative( 'https://subdomain.example2.com', 'https://test2.com/test.jpg' ),
            new CustomCreative( 'https://subdomain.example3.com', 'https://test3.com/test.jpg' )
        ];
        const totalItems = 3;
        spyOn( underTest, 'refreshCustomCreatives' ).and.returnValue( of( {
            totalItems,
            items: mockCustomCreatives
        } ) );
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();
        spyOn( mockCreativeService, 'generateCustomCreatives' ).and.returnValue( of( event ) );
        spyOn( mockRouter, 'navigate').and.stub();
        spyOn( mockAlertsService, 'showSuccess' ).and.stub();
        spyOn( mockLocalizationService, 'localize' ).and.stub();

        // when
        underTest.generate( mockData );

        // then
        expect( mockCreativeService.generateCustomCreatives ).toHaveBeenCalledWith( underTest.siteId, mockData.campaignId, mockData );
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( 'creativeIds', JSON.stringify( underTest.lastedCreativeIds ) );
        expect( underTest.refreshCustomCreatives ).toHaveBeenCalledWith( underTest.campaignId );
        expect( mockRouter.navigate).not.toHaveBeenCalled();
        expect( mockAlertsService.showSuccess ).toHaveBeenCalled();
        expect( mockLocalizationService.localize ).toHaveBeenCalled();
    } );

    it( 'Method initConditions SHOULD work correctly WHEN called', () => {
        const mockZoneId = 'mockZoneId';
        const mockTodate = mockMomentService.addDays( mockMomentService.getDateToday(), 1 );
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( { subscribe: ( callback: Function ) => callback( mockZoneId ) } );
        spyOn( mockMomentService, 'getDateDaysBefore' ).and.returnValue( 'mockFromDate' );
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( mockTodate );
        spyOn( mockMomentService, 'createDateParameter' ).and.callFake( ( date: string, zoneId: string ) => `${ date }-${ zoneId }` );

        underTest.initConditions();

        expect( underTest.zoneId ).toEqual( mockZoneId );
        expect( mockMomentService.getDateDaysBefore ).toHaveBeenCalledWith( 30 );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
        expect( mockMomentService.createDateParameter ).toHaveBeenCalledWith( 'mockFromDate', mockZoneId );
        expect( mockMomentService.createDateParameter ).toHaveBeenCalledWith( mockTodate, mockZoneId );
        expect( underTest.conditions ).toEqual( new CustomCreativeLinksSearchCondition( 1, 15, 'mockFromDate-mockZoneId', mockTodate + '-mockZoneId' ) )
    } );


    it( 'Method refreshCustomCreatives SHOULD call listCustomCreatives with the correct arguments', () => {
        // given
        const campaignId = 1;
        underTest.siteId = 2;
        const conditions = new CustomCreativeLinksSearchCondition( 1, 15 );
        underTest.conditions = conditions;
        const mockCustomCreatives = [
            new CustomCreative( 'https://subdomain.example1.com', 'https://test1.com/test.jpg' ),
            new CustomCreative( 'https://subdomain.example2.com', 'https://test2.com/test.jpg' ),
            new CustomCreative( 'https://subdomain.example3.com', 'https://test3.com/test.jpg' )
        ];
        const expected = new CustomCreativeData( customCreatives, 15);
        spyOn( mockCreativeService, 'listCustomCreatives' ).and.returnValue( Observable.of( expected ) );

        // when
        underTest.refreshCustomCreatives( campaignId );

        // then
        expect( mockCreativeService.listCustomCreatives ).toHaveBeenCalledWith( underTest.siteId, campaignId, conditions );
    } );

    it( 'Method onCampaignIdChange SHOULD unsubscribe from customCreativeSubscription and set isLoading to false', () => {
        // given
        underTest.campaignId = 123;
        underTest.customCreativeSubscription = new Subscription();
        underTest.customCreativeSubscription.add( new Subscription() );
        spyOn( underTest.customCreativeSubscription, 'unsubscribe' ).and.stub();
        spyOn( underTest, 'refreshCustomCreatives' ).and.stub();
        underTest.isLoading = true;

        // when
        underTest.onCampaignIdChange( 123 );

        // then
        expect( underTest.customCreativeSubscription.unsubscribe ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method onCampaignIdChange SHOULD refresh custom creatives if have campaignId', () => {
        // given
        spyOn( underTest, 'refreshCustomCreatives' ).and.stub();
        underTest.campaignId = null;

        // when
        underTest.onCampaignIdChange( 123 );

        // then
        expect( underTest.refreshCustomCreatives ).toHaveBeenCalledWith( 123 );
    } );
} );
