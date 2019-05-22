import { TestBed, inject } from '@angular/core/testing';
import {
    ActivateAccountComponent,
    AuthService,
    CountryService,
    PublisherAccountService,
    PublisherRegistrationCampaignDetails
} from '../../../app';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs/Observable';

class MockActivatedRoute {
    queryParams = {
    }
};

class MockAuthService {
    activate( activationCode: string ): Observable<boolean> {
        return null;
    }
};

class MockCountryService {
    getPublisherRegistrationCampaignDetails( countryCode: string ): Observable<PublisherRegistrationCampaignDetails> {
        return null;
    }
};

class MockPublisherAccountService {
    getCountryCodeBy( accountId: string ) {
        return null;
    }
};

describe( 'ActivateAccountComponent Test', () => {
    let underTest: ActivateAccountComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockAuthService = new MockAuthService();
    const mockCountryService = new MockCountryService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        });
    });

    beforeEach( inject( [AuthService, ActivatedRoute, CountryService, PublisherAccountService],
        ( authService: AuthService, activatedRoute: ActivatedRoute, countryService: CountryService,
                publisherAccountService: PublisherAccountService
        ) => {
            underTest = new ActivateAccountComponent( authService, activatedRoute,
                    countryService, publisherAccountService )
            }) );

    it( 'Method ngOnInit SHOULD call getAccountIdFromQueryParameters WHEN called', () => {
        // given
        spyOn( underTest, 'getAccountIdFromQueryParameters' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getAccountIdFromQueryParameters ).toHaveBeenCalled();
    });

    it( 'Method activate SHOULD execute activate and call trackPublisherRegistrationCampaign WHEN account is activated successfully', () => {
        // given
        const isActivated: boolean = true;
        spyOn( mockAuthService, 'activate' ).and.returnValue( Observable.of( isActivated ) );
        spyOn( underTest, 'trackPublisherRegistrationCampaign' ).and.stub();

        // when
        underTest.activate();

        // then
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.isActivated ).toBe( isActivated );
        expect( underTest.trackPublisherRegistrationCampaign ).toHaveBeenCalled();
    });

    it( 'Method activate SHOULD execute activate and not call trackPublisherRegistrationCampaign WHEN account is not activated successfully', () => {
        // given
        const isActivated: boolean = false;
        spyOn( mockAuthService, 'activate' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'trackPublisherRegistrationCampaign' ).and.stub();

        // when
        underTest.activate();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isActivated ).toBe( isActivated );
        expect( underTest.trackPublisherRegistrationCampaign ).not.toHaveBeenCalled();
    });

    it( 'Method getAccountIdFromQueryParameters SHOULD set accountId WHEN accountId parameter included in url', () => {
        // given
        const expected = '123456';
        mockActivatedRoute.queryParams = Observable.of( { accountId: expected } );

        // when
        underTest.getAccountIdFromQueryParameters();

        // then
        expect( expected ).toEqual( underTest.accountId );
    });

    it( 'Method getAccountIdFromQueryParameters SHOULD not set accountId WHEN accountId parameter is not included in url', () => {
        // given
        const expected = '';
        mockActivatedRoute.queryParams = Observable.of();

        // when
        underTest.getAccountIdFromQueryParameters();

        // then
        expect( expected ).toEqual( underTest.accountId );
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get country code and tracking details and track publisher registration campaign WHEN country code is found and tracking details is available and tracking is enabled and tracker domain and campaign id are present', () => {
        // given
        underTest.accountId = '123456';
        const countryCode: string = 'SG';
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const trackerDomain: string = 'trackerDomain';
        const publisherRegistrationCampaignId: string = 'publisherRegistrationCampaignId';
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const atw = 'atw';
        const url = 'http:sample.url';
        spyOn( mockPublisherAccountService, 'getCountryCodeBy' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.returnValue( atw );
        spyOn( underTest, 'createTrackingUrl' ).and.returnValue( url );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockPublisherAccountService.getCountryCodeBy ).toHaveBeenCalledWith( underTest.accountId );
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( countryCode );
        expect( underTest.createAtw ).toHaveBeenCalledWith( publisherRegistrationCampaignId );
        expect( underTest.createTrackingUrl ).toHaveBeenCalledWith( trackerDomain );
        expect( underTest.insertScript ).toHaveBeenCalledWith( atw, url );
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get country code not track publisher registration campaign WHEN country code is not found', () => {
        // given
        underTest.accountId = '123456';
        spyOn( mockPublisherAccountService, 'getCountryCodeBy' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.stub();
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockPublisherAccountService.getCountryCodeBy ).toHaveBeenCalledWith( underTest.accountId );
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get country code and tracking details and not track publisher registration campaign WHEN country code is found and tracking details is not available', () => {
        // given
        underTest.accountId = '123456';
        const countryCode: string = 'SG';
        spyOn( mockPublisherAccountService, 'getCountryCodeBy' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockPublisherAccountService.getCountryCodeBy ).toHaveBeenCalledWith( underTest.accountId );
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( countryCode );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get country code and not tracking details and track publisher registration campaign WHEN country code is found and tracking details is available and tracking is disabled', () => {
        // given
        underTest.accountId = '123456';
        const countryCode: string = 'SG';
        const isPublisherRegistrationCampaignEnabled: boolean = false;
        const trackerDomain: string = 'trackerDomain';
        const publisherRegistrationCampaignId: string = 'publisherRegistrationCampaignId';
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        spyOn( mockPublisherAccountService, 'getCountryCodeBy' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockPublisherAccountService.getCountryCodeBy ).toHaveBeenCalledWith( underTest.accountId );
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( countryCode );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get country code and tracking details and not track publisher registration campaign WHEN country code is found and tracking details is available and tracking is enabled and tracker domain is not present', () => {
        // given
        underTest.accountId = '123456';
        const countryCode: string = 'SG';
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const trackerDomain: string = '';
        const publisherRegistrationCampaignId: string = 'publisherRegistrationCampaignId';
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const atw = 'atw';
        const url = 'http:sample.url';
        spyOn( mockPublisherAccountService, 'getCountryCodeBy' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockPublisherAccountService.getCountryCodeBy ).toHaveBeenCalledWith( underTest.accountId );
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( countryCode );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get country code and not tracking details and track publisher registration campaign WHEN country code is found and tracking details is available and tracking is enabled and campaign id is not present', () => {
        // given
        underTest.accountId = '123456';
        const countryCode: string = 'SG';
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const trackerDomain: string = 'trackerDomain';
        const publisherRegistrationCampaignId: string ='';
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const atw = 'atw';
        const url = 'http:sample.url';
        spyOn( mockPublisherAccountService, 'getCountryCodeBy' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign();

        // then
        expect( mockPublisherAccountService.getCountryCodeBy ).toHaveBeenCalledWith( underTest.accountId );
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( countryCode );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method createAtw SHOULD create correct atw when called', () => {
        // given
        underTest.accountId = '123456';
        const publisherRegistrationCampaignId: string = 'mcn';
        const expected: Object = { "mcn": "mcn", "param": { "result_id": "1", "identifier": "123456" } };

        // when
        let actual = underTest.createAtw( publisherRegistrationCampaignId );

        // then
        expect( expected ).toEqual( actual );
    });

    it ( 'Method createTrackingUrl SHOULD create correct url when called', () => {
        // given
        underTest.trackingProtocol = 'http';
        const trackerDomain: string = 'trackerDomain';
        const dateTime: number = 1558431082157;
        const expected: string = 'http://cv.trackerDomain/js/nct/cv.js?cb=1558431082157';
        spyOn( underTest, 'getDateTime' ).and.returnValue( dateTime );

        // when
        let actual = underTest.createTrackingUrl(trackerDomain);

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.getDateTime ).toHaveBeenCalled();
    } );
});