import { TestBed, inject } from '@angular/core/testing';
import {
    InvitationUrlComponent,
    PublisherAccountService,
    ReferralService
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

describe( 'InvitationUrlComponent Test', () => {
    let underTest: InvitationUrlComponent;
    const mockReferralService = new MockReferralService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ReferralService, useValue: mockReferralService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        } );
    } );

    beforeEach( inject( [ReferralService, PublisherAccountService],
        ( referralService: ReferralService,
            publisherAccountService: PublisherAccountService ) => {
            underTest = new InvitationUrlComponent( referralService, publisherAccountService )
        } ) );

    it( 'Method ngOnInit SHOULD set correct invitationLinkUrl WHEN get hashed publisher id successfully', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const currentUrl = 'http://localhost:4200';
        const expectedInvitationLinkUrl = 'http://localhost:4200/#/sign-up?referral_id=hashedPublisherId';
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( Observable.of( hashedPublisherId ) );
        spyOn( underTest, 'getCurrentUrl' ).and.returnValue( currentUrl );
        spyOn( underTest, 'showFailedAlert' );

        //when
        underTest.ngOnInit();

        //then
        expect( mockPublisherAccountService.getHashedPublisherId ).toHaveBeenCalled();
        expect( underTest.invitationLinkUrl ).toBe( expectedInvitationLinkUrl );
        expect( underTest.getCurrentUrl ).toHaveBeenCalled();
        expect( underTest.showFailedAlert ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call showFailedAlert WHEN fail to get hashed publisher id', () => {
        // given
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'showFailedAlert' );

        //when
        underTest.ngOnInit();

        //then
        expect( underTest.showFailedAlert ).toHaveBeenCalled();
    } );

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