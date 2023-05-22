import { Password, PublisherAccountService, StringService } from '../../../../../app';
import {
    UpdatePasswordComponent
} from '../../../../../app/dashboard/account-settings/publisher-account/update-password/update-password.component';
import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';

class MockStringService {
    hashMd5( value: string ): string {
        return value;
    }
}

class MockPublisherAccountService {
    updatePassword( password: string ): Observable<boolean> {
        return Observable.of( true );
    }
}

describe( 'UpdatePasswordComponent Test', () => {
    let underTest: UpdatePasswordComponent;
    const mockStringService = new MockStringService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: StringService, useValue: mockStringService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
            ]
        } );
    } );

    beforeEach( inject( [StringService, PublisherAccountService],
        ( stringService: StringService, publisherAccountService: PublisherAccountService ) => {
            underTest = new UpdatePasswordComponent( stringService, publisherAccountService );
        } ) );

    it( 'Method update SHOULD update password when call success', () => {
        // given
        const isPasswordUpdated = true;
        underTest.isUpdated = false;
        underTest.isFailed = false;
        underTest.isLoading = false;
        underTest.currentPassword = 'currentPassword';
        underTest.newPassword = 'newPassword';
        const currentPassword = 'hashedCurrentPassword';
        const newPassword = 'hashedNewPassword';
        const password = new Password( currentPassword, newPassword );
        spyOn( mockStringService, 'hashMd5' ).and.returnValues( currentPassword, newPassword );
        spyOn( mockPublisherAccountService, 'updatePassword' ).and.returnValue( Observable.of( isPasswordUpdated ) );

        // when
        underTest.update();

        // then
        expect( mockStringService.hashMd5 ).toHaveBeenCalledTimes( 2 );
        expect( mockStringService.hashMd5 ).toHaveBeenCalledWith( underTest.currentPassword );
        expect( mockStringService.hashMd5 ).toHaveBeenCalledWith( underTest.newPassword );
        expect( mockPublisherAccountService.updatePassword ).toHaveBeenCalledWith( password );
        expect( underTest.isUpdated ).toBe( isPasswordUpdated );
        expect( underTest.isFailed ).toBe( !isPasswordUpdated );
        expect( underTest.isLoading ).toBeFalsy();
    } );
} );
