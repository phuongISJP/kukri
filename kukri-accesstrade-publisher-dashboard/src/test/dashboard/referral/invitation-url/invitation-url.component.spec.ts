import { TestBed, inject } from '@angular/core/testing';
import {
    InvitationUrlComponent,
    PublisherAccountService,
    ReferralService,
    CountryService
} from '../../../../app';
import { Observable, throwError } from 'rxjs';

class MockReferralService {
    upsertReferral(): Observable<boolean> {
        return null;
    }
};

class MockPublisherAccountService {
    getHashedPublisherId(): Observable<string> {
        return null;
    }
}

class MockCountryService {
    getPublisherCountryCode(): Observable<string> {
        return null;
    }
}

describe( 'InvitationUrlComponent Test', () => {
    let underTest: InvitationUrlComponent;
    const mockReferralService = new MockReferralService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCountryService = new MockCountryService();
    
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ReferralService, useValue: mockReferralService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CountryService, useValue: mockCountryService }
            ]
        } );
    } );

    beforeEach( inject( [ReferralService, PublisherAccountService, CountryService],
        ( referralService: ReferralService,
            publisherAccountService: PublisherAccountService,
            countryService: CountryService ) => {
            underTest = new InvitationUrlComponent( referralService, publisherAccountService, countryService )
        }) );

    it( 'Method ngOnInit SHOULD set correct invitationLinkUrl WHEN get hashed publisher id successfully', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'MY';
        const currentUrl = 'http://localhost:4200';
        const appendParameterUrl = 'country=my&referral_id=hashedPublisherId';
        const expectedInvitationLinkUrl = 'http://localhost:4200/#/sign-up?country=my&referral_id=hashedPublisherId';
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( Observable.of( hashedPublisherId ) );
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( underTest, 'generateInvitationLinkUrl' ).and.returnValue( expectedInvitationLinkUrl );
        spyOn( underTest, 'showFailedAlert' );

        // when
        underTest.ngOnInit();

        // then
        expect( mockPublisherAccountService.getHashedPublisherId ).toHaveBeenCalled();
        expect( mockCountryService.getPublisherCountryCode ).toHaveBeenCalled();
        expect( underTest.invitationLinkUrl ).toBe( expectedInvitationLinkUrl );
        expect( underTest.generateInvitationLinkUrl ).toHaveBeenCalledWith( 'my', hashedPublisherId );
        expect( underTest.showFailedAlert ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call showFailedAlert WHEN fail to get hashed publisher id', () => {
        // given
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'showFailedAlert' );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.showFailedAlert ).toHaveBeenCalled();
    } );

    it( 'Method generateInvitationLinkUrl SHOULD return correct url WHEN isProductionGlobalDashboard is true', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'sg';
        const appendParameterUrl = 'country=sg&referral_id=hashedPublisherId';
        const currentUrl = 'http://localhost:4200';
        const expected = 'https://pub.accesstrade.global/#/sign-up?country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'getCurrentUrl' ).and.returnValue( currentUrl );
        spyOn( underTest, 'isProductionGlobalDashboard' ).and.returnValue( true );
        spyOn( underTest, 'appendParameters' ).and.returnValue( appendParameterUrl );

        // when
        let actual = underTest.generateInvitationLinkUrl( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.isProductionGlobalDashboard ).toHaveBeenCalled();
        expect( underTest.appendParameters ).toHaveBeenCalledWith( countryCode, hashedPublisherId );
    });

    it( 'Method generateInvitationLinkUrl SHOULD return correct url WHEN isProductionGlobalDashboard is false', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'id';
        const appendParameterUrl = 'country=sg&referral_id=hashedPublisherId';
        const currentUrl = 'http://localhost:4200';
        const expected = 'http://localhost:4200/#/sign-up?country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'getCurrentUrl' ).and.returnValue( currentUrl );
        spyOn( underTest, 'isProductionGlobalDashboard' ).and.returnValue( false );
        spyOn( underTest, 'appendParameters' ).and.returnValue( appendParameterUrl );

        // when
        let actual = underTest.generateInvitationLinkUrl( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.isProductionGlobalDashboard ).toHaveBeenCalled();
        expect( underTest.appendParameters ).toHaveBeenCalledWith( countryCode, hashedPublisherId );
    });

    it( 'Method appendParameters SHOULD return parameter with country code WHEN isCountrySelectionEnabled is true', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'SG';
        const expected = 'country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'isCountrySelectionEnabled' ).and.returnValue( true );

        // when
        let actual = underTest.appendParameters( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method appendParameters SHOULD return parameter without country code WHEN isCountrySelectionEnabled is false', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'TH';
        const expected = 'referral_id=hashedPublisherId';
        spyOn( underTest, 'isCountrySelectionEnabled' ).and.returnValue( false );

        // when
        let actual = underTest.appendParameters( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method onCopy SHOULD call showCopiedAlert WHEN isCopied is true and upsert referral id successfully', () => {
        // given
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showCopiedAlert' );
        spyOn( underTest, 'showFailedAlert' );

        //when
        underTest.onCopy( true );

        //then
        expect( underTest.showCopiedAlert ).toHaveBeenCalled();
        expect( underTest.showFailedAlert ).not.toHaveBeenCalled();
    } );

    it( 'Method onCopy SHOULD call showFailedAlert WHEN isCopied is true and fail to upsert referral id', () => {
        // given
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'showCopiedAlert' );
        spyOn( underTest, 'showFailedAlert' );

        //when
        underTest.onCopy( true );

        //then
        expect( underTest.showCopiedAlert ).not.toHaveBeenCalled();
        expect( underTest.showFailedAlert ).toHaveBeenCalled();
    } );

    it( 'Method onCopy SHOULD call showFailedAlert WHEN isCopied is false', () => {
        //given
        spyOn( mockReferralService, 'upsertReferral' );
        spyOn( underTest, 'showCopiedAlert' );
        spyOn( underTest, 'showFailedAlert' );

        //when
        underTest.onCopy( false );

        //then
        expect( mockReferralService.upsertReferral ).not.toHaveBeenCalled();
        expect( underTest.showCopiedAlert ).not.toHaveBeenCalled();
        expect( underTest.showFailedAlert ).toHaveBeenCalled();
    } );
} );