import { TestBed, inject } from '@angular/core/testing';
import {
    ActivatedAccount,
    ActivateAccountComponent,
    AuthService,
    CountryService,
    PublisherRegistrationCampaignDetails
} from '../../../app';
import { Observable } from 'rxjs/Observable';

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

describe( 'ActivateAccountComponent Test', () => {
    let underTest: ActivateAccountComponent;
    const mockAuthService = new MockAuthService();
    const mockCountryService = new MockCountryService();
    const activatedAccount: ActivatedAccount = new ActivatedAccount( 123456, 'SG' );

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: CountryService, useValue: mockCountryService }
            ]
        });
    });

    beforeEach( inject( [AuthService, CountryService],
        ( authService: AuthService, countryService: CountryService
        ) => {
            underTest = new ActivateAccountComponent( authService, countryService )
            }) );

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

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and track publisher registration campaign WHEN tracking details is available and tracking is enabled and tracker domain and campaign id are present', () => {
        // given
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const trackerDomain: string = 'trackerDomain';
        const publisherRegistrationCampaignId: string = 'publisherRegistrationCampaignId';
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const atw = 'atw';
        const url = 'http:sample.url';
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.returnValue( atw );
        spyOn( underTest, 'createTrackingUrl' ).and.returnValue( url );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( activatedAccount.countryCode );
        expect( underTest.createAtw ).toHaveBeenCalledWith( activatedAccount.accountId, publisherRegistrationCampaignId );
        expect( underTest.createTrackingUrl ).toHaveBeenCalledWith( trackerDomain );
        expect( underTest.insertScript ).toHaveBeenCalledWith( atw, url );
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is not available', () => {
        // given
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( activatedAccount.countryCode );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is available and tracking is disabled', () => {
        // given
        const isPublisherRegistrationCampaignEnabled: boolean = false;
        const trackerDomain: string = 'trackerDomain';
        const publisherRegistrationCampaignId: string = 'publisherRegistrationCampaignId';
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( activatedAccount.countryCode );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is available and tracking is enabled and tracker domain is not present', () => {
        // given
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const trackerDomain: string = '';
        const publisherRegistrationCampaignId: string = 'publisherRegistrationCampaignId';
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const atw = 'atw';
        const url = 'http:sample.url';
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( activatedAccount.countryCode );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is available and tracking is enabled and campaign id is not present', () => {
        // given
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const trackerDomain: string = 'trackerDomain';
        const publisherRegistrationCampaignId: string ='';
        const trackingDetails: PublisherRegistrationCampaignDetails =
            new PublisherRegistrationCampaignDetails(isPublisherRegistrationCampaignEnabled,
                    trackerDomain, publisherRegistrationCampaignId);
        const atw = 'atw';
        const url = 'http:sample.url';
        spyOn( mockCountryService, 'getPublisherRegistrationCampaignDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'createTrackingUrl' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCountryService.getPublisherRegistrationCampaignDetails ).toHaveBeenCalledWith( activatedAccount.countryCode );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.createTrackingUrl ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method createAtw SHOULD create correct atw when called', () => {
        // given
        const publisherRegistrationCampaignId: string = 'mcn';
        const expected: Object = { "mcn": "mcn", "param": { "result_id": "1", "identifier": "123456" } };

        // when
        let actual = underTest.createAtw( activatedAccount.accountId, publisherRegistrationCampaignId );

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