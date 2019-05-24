import { TestBed, inject } from '@angular/core/testing';
import {
    ActivatedAccount,
    ActivateAccountComponent,
    AuthService,
    CampaignService,
    TrackingDetails
} from '../../../app';
import { Observable } from 'rxjs/Observable';

class MockAuthService {
    activate( activationCode: string ): Observable<boolean> {
        return null;
    }
};

class MockCampaignService {
    getConversionTrackingDetails( countryCode: string, trackingName: string ): Observable<TrackingDetails> {
        return null;
    }
}

describe( 'ActivateAccountComponent Test', () => {
    let underTest: ActivateAccountComponent;
    const mockAuthService = new MockAuthService();
    const mockCampaignService = new MockCampaignService();
    const activatedAccount: ActivatedAccount = new ActivatedAccount( 123456, 'SG' );
    const trackingName: string = 'PUBLISHER_REGISTRATION';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: CampaignService, useValue: mockCampaignService }
            ]
        });
    });

    beforeEach( inject( [AuthService, CampaignService],
        ( authService: AuthService, campaignService: CampaignService
        ) => {
            underTest = new ActivateAccountComponent( authService, campaignService )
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

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and track publisher registration campaign WHEN tracking details is available and tracking is enabled and md5 campaign id and url are present', () => {
        // given
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const isTrackingEnabled: boolean = true;
        const md5CampaignId: string = 'md5CampaignId';
        const url: string = 'http://url';
        const trackingDetails: TrackingDetails = new TrackingDetails( isTrackingEnabled, md5CampaignId, url );
        const atw = 'atw';
        spyOn( mockCampaignService, 'getConversionTrackingDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.returnValue( atw );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCampaignService.getConversionTrackingDetails ).toHaveBeenCalledWith( activatedAccount.countryCode, trackingName );
        expect( underTest.createAtw ).toHaveBeenCalledWith( activatedAccount.accountId, md5CampaignId );
        expect( underTest.insertScript ).toHaveBeenCalledWith( atw, url );
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is not available', () => {
        // given
        spyOn( mockCampaignService, 'getConversionTrackingDetails' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCampaignService.getConversionTrackingDetails ).toHaveBeenCalledWith( activatedAccount.countryCode, trackingName );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is available and tracking is disabled', () => {
        // given
        const isTrackingEnabled: boolean = false;
        const md5CampaignId: string = 'md5CampaignId';
        const url: string = "http://url";
        const trackingDetails: TrackingDetails = new TrackingDetails( isTrackingEnabled, md5CampaignId, url );
        spyOn( mockCampaignService, 'getConversionTrackingDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCampaignService.getConversionTrackingDetails ).toHaveBeenCalledWith( activatedAccount.countryCode, trackingName );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is available and tracking is enabled and md5 campaign id is not present', () => {
        // given
        const isTrackingEnabled: boolean = true;
        const md5CampaignId: string = '';
        const url: string = "http://url";
        const trackingDetails: TrackingDetails = new TrackingDetails( isTrackingEnabled, md5CampaignId, url );
        spyOn( mockCampaignService, 'getConversionTrackingDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCampaignService.getConversionTrackingDetails ).toHaveBeenCalledWith( activatedAccount.countryCode, trackingName );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
        expect( underTest.insertScript ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaign SHOULD get tracking details and not track publisher registration campaign WHEN tracking details is available and tracking is enabled and url is not present', () => {
        // given
        const isTrackingEnabled: boolean = true;
        const md5CampaignId: string = 'md5CampaignId';
        const url: string = '';
        const trackingDetails: TrackingDetails = new TrackingDetails( isTrackingEnabled, md5CampaignId, url );
        spyOn( mockCampaignService, 'getConversionTrackingDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaign( activatedAccount );

        // then
        expect( mockCampaignService.getConversionTrackingDetails ).toHaveBeenCalledWith( activatedAccount.countryCode, trackingName );
        expect( underTest.createAtw ).not.toHaveBeenCalled();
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
});