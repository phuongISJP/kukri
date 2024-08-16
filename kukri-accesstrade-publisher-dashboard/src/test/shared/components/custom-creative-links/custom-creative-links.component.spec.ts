import { inject, TestBed } from '@angular/core/testing';
import { BehaviorSubject, Observable } from 'rxjs';
import {
    AlertsService,
    CampaignService,
    CountryService,
    CreativeService,
    CustomCreative,
    CustomCreativeData,
    CustomCreativeLinksComponent,
    CustomCreativeLinksSearchCondition,
    GoogleChartsService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    SiteService
} from '../../../../app';
import { Assert } from '../../../assert';
import { ActivatedRoute, Router } from '@angular/router';

class MockCreativeService {
    currentPageCustomCreatives: BehaviorSubject<CustomCreativeData> = new BehaviorSubject<CustomCreativeData>(null);
    currentPageCustomCreatives$: Observable<CustomCreativeData> = this.currentPageCustomCreatives.asObservable();

    listCustomCreatives( siteId: number, campaignId: number ): Observable<any> {
        return null;
    }

    generateCustomCreative( siteId: number, campaignId: number, newCustomCreative: CustomCreative ): Observable<any> {
        return null;
    }
}

class MockMomentService {
    addDays( date: any, days: number ): any {}
    getMoment() {
        return null;
    }
    getDateToday(): any {
        return null;
    }

    formatDate( momentDate: any, dateFormat: string ): string {
        return null;
    }

    getDateDaysBefore( days: number ): any {
        return null;
    }

    createDateParameter( date: string, _zoneId: string ): any {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth(): boolean {
        return false;
    }
}

class MockLocalizationService {
    localize( localizationString: string ): Observable<string> {
        return null;
    }
}

class MockLocalStorageService {
    getStringItem( key: string ): string {
        return null;
    }

    setItem( key: string, value: string ): void {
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
    queryParams: Observable<any> = Observable.of( {} );
}

class MockAlertsService {
    showSuccess( message: string ): void {
    }
}

describe( 'CustomCreativeLinksComponent Test', () => {
    let underTest: CustomCreativeLinksComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockMomentService = new MockMomentService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCountryService = new MockCountryService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockAlertsService = new MockAlertsService();
    const mockLocalizationService = new MockLocalizationService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignService, useValue: mockCreativeService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: LocalizationService, useValue: mockLocalizationService },
            ]
        } );
    } );

    beforeEach(
        inject( [
                CreativeService,
                GoogleChartsService,
                SiteService,
                MomentService,
                CountryService,
                LocalStorageService,
                Router,
                ActivatedRoute,
                AlertsService,
                LocalizationService
            ],
            (  creativeService: CreativeService,
               googleChartsService: GoogleChartsService,
               siteService: SiteService,
               momentService: MomentService,
               countryService: CountryService,
               localStorageService: LocalStorageService,
               router: Router,
               activatedRoute: ActivatedRoute,
               alertsService: AlertsService,
               localizationService: LocalizationService
            ) => {
                underTest = new CustomCreativeLinksComponent(
                    creativeService,
                    googleChartsService,
                    siteService,
                    momentService,
                    countryService,
                    localStorageService,
                    router,
                    activatedRoute,
                    alertsService,
                    localizationService
                );
            }
        )
    );

    it( 'Method ngOnInit SHOULD work correctly WHEN not occurred error', () => {
        // given
        const siteId = 100;
        underTest.campaignTabAvailable = true;
        const conditions: CustomCreativeLinksSearchCondition = new CustomCreativeLinksSearchCondition( 1, 15 );
        underTest.conditions = conditions;
        underTest.isMobileView = false;
        underTest.tabIndex = 0;
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'getIdFromStorage' ).and.stub();
        spyOn( underTest, 'refreshCustomCreatives' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( false );
        const htmlElement: HTMLElement = document.createElement( 'new-creative' );
        spyOn( document, 'getElementById' ).and.returnValue( htmlElement );
        spyOn(mockActivatedRoute.queryParams, 'subscribe').and.callFake((callback: Function) => callback({tabIndex: 3}));

        // when
        underTest.ngOnInit();

        // then
        Assert.assertSame( underTest.siteId, siteId );
        Assert.assertSame( underTest.conditions, conditions );
        expect( mockActivatedRoute.queryParams.subscribe ).toHaveBeenCalled();
        expect( underTest.tabIndex ).toEqual( 3 );
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.getIdFromStorage ).toHaveBeenCalled();
        expect( underTest.refreshCustomCreatives ).toHaveBeenCalled();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.isMobileView ).toBeFalsy();
    } );

    it('Method generate SHOULD update createdCustomCreative and call refreshCustomCreatives WHEN response isStatusOk is true', () => {
        // given
        const customCreative: CustomCreative = new CustomCreative();
        const response = { isStatusOk: true, data: customCreative };
        spyOn(mockCreativeService, 'generateCustomCreative').and.returnValue(Observable.of(response));
        spyOn(underTest, 'refreshCustomCreatives').and.stub();
        spyOn(mockLocalizationService, 'localize').and.returnValue('Creative link is generated successfully!');
        spyOn(mockAlertsService, 'showSuccess').and.stub();

        // when
        underTest.generate(customCreative);

        // then
        expect(underTest.createdCustomCreative).toEqual(customCreative);
        expect(underTest.refreshCustomCreatives).toHaveBeenCalledWith(underTest.campaignId);
        expect(mockLocalizationService.localize).toHaveBeenCalledWith('Creative link is generated successfully!');
        expect(mockAlertsService.showSuccess).toHaveBeenCalledWith('Creative link is generated successfully!');
    });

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
        const customCreatives = [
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

    it( 'Method getIdFromStorage SHOULD update lastedCreativeIds with parsed ids from localStorage', () => {
        // given
        const ids = '[1, 2, 3]';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( ids );

        // when
        underTest.getIdFromStorage();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( 'creativeIds' );
        expect( underTest.lastedCreativeIds ).toEqual( [1, 2, 3] );
    } );

    it( 'Method getIdFromStorage SHOULD update lastedCreativeIds to an empty array if localStorage does not have ids', () => {
        // given
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( null );

        // when
        underTest.getIdFromStorage();

        // then
        expect( mockLocalStorageService.getStringItem ).toHaveBeenCalledWith( 'creativeIds' );
        expect( underTest.lastedCreativeIds ).toEqual( [] );
    } );
} );
