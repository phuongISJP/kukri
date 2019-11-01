import { TestBed, inject } from '@angular/core/testing';
import {
    ActivatedAccount,
    ActivateAccountComponent,
    AuthService,
    CampaignService,
    TrackingDetails
} from '../../../app';
import { Observable } from 'rxjs/Observable';
import { ActivatedRoute, Params } from '@angular/router';

class MockAuthService {
    activate( activationCode: string ): Observable<boolean> {
        return null;
    }
};

class MockCampaignService {
    getEnabledConversionTrackingDetails( countryCode: string, trackingName: string ): Observable<TrackingDetails> {
        return null;
    }
}

export class MockActivatedRoute {
    queryParams = {
    }
};

describe( 'ActivateAccountComponent Test', () => {
    let underTest: ActivateAccountComponent;
    const mockAuthService = new MockAuthService();
    const mockCampaignService = new MockCampaignService();
    const activatedAccount: ActivatedAccount = new ActivatedAccount( 123456, 'SG' );
    const trackingName: string = 'PUBLISHER_REGISTRATION';
    const mockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: CampaignService, useValue: mockCampaignService},
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
             ]
        });
    });

    beforeEach( inject( [AuthService, CampaignService, ActivatedRoute],
        ( authService: AuthService, campaignService: CampaignService, route: ActivatedRoute
        ) => {
            underTest = new ActivateAccountComponent( authService, campaignService , route)
            }) );

    it( 'Method ngOnInit SHOULD call activate and set correct ActivateCode data WHEN it called', () => {
        // given
        spyOn( underTest, 'activate' ).and.stub();

        //when
        underTest.ngOnInit();

        //then
        expect( underTest.activate ).toHaveBeenCalled();
    });

    it( 'Method activate SHOULD execute activate and call trackPublisherRegistrationCampaignConversion WHEN account is activated successfully', () => {
        // given
        const isActivated: boolean = true;
        const encryptedActivateCode: string = 'encryptedActivateCode';
        spyOn( underTest, 'getActivateCode' ).and.returnValue( encryptedActivateCode );
        spyOn( mockAuthService, 'activate' ).and.returnValue( Observable.of( isActivated ) );
        spyOn( underTest, 'trackPublisherRegistrationCampaignConversion' ).and.stub();

        // when
        underTest.activate();

        // then
        expect( underTest.getActivateCode ).toHaveBeenCalled();
        expect( underTest.isActivated ).toBe( isActivated );
        expect( underTest.trackPublisherRegistrationCampaignConversion ).toHaveBeenCalled();
    });

    it( 'Method activate SHOULD execute activate and not call trackPublisherRegistrationCampaignConversion WHEN account is not activated successfully', () => {
        // given
        const isActivated: boolean = false;
        const encryptedActivateCode: string = 'encryptedActivateCode';
        spyOn( underTest, 'getActivateCode' ).and.returnValue( encryptedActivateCode );
        spyOn( mockAuthService, 'activate' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'trackPublisherRegistrationCampaignConversion' ).and.stub();

        // when
        underTest.activate();

        // then
        expect( underTest.getActivateCode ).toHaveBeenCalled();
        expect( underTest.isActivated ).toBe( isActivated );
        expect( underTest.trackPublisherRegistrationCampaignConversion ).not.toHaveBeenCalled();
    });

    it( 'Method trackPublisherRegistrationCampaignConversion SHOULD get enabled tracking details and track publisher registration campaign WHEN enabled tracking details is available', () => {
        // given
        const isPublisherRegistrationCampaignEnabled: boolean = true;
        const trackingCampaignId: string = 'trackingCampaignId';
        const url: string = 'http://url';
        const trackingDetails: TrackingDetails = new TrackingDetails( trackingCampaignId, url );
        const atw = 'atw';
        spyOn( mockCampaignService, 'getEnabledConversionTrackingDetails' ).and.returnValue( Observable.of( trackingDetails ) );
        spyOn( underTest, 'createAtw' ).and.returnValue( atw );
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaignConversion( activatedAccount );

        // then
        expect( mockCampaignService.getEnabledConversionTrackingDetails ).toHaveBeenCalledWith( activatedAccount.countryCode, trackingName );
        expect( underTest.createAtw ).toHaveBeenCalledWith( activatedAccount.accountId, trackingCampaignId );
        expect( underTest.insertScript ).toHaveBeenCalledWith( atw, url );
    });

    it( 'Method trackPublisherRegistrationCampaignConversion SHOULD get enabled tracking details and not track publisher registration campaign WHEN enabled tracking details is not available', () => {
        // given
        spyOn( mockCampaignService, 'getEnabledConversionTrackingDetails' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'createAtw' ).and.stub();
        spyOn( underTest, 'insertScript' ).and.stub();

        // when
        underTest.trackPublisherRegistrationCampaignConversion( activatedAccount );

        // then
        expect( mockCampaignService.getEnabledConversionTrackingDetails ).toHaveBeenCalledWith( activatedAccount.countryCode, trackingName );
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