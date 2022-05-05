import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    PublisherAccountService,
    Account,
    AccountEditComponent,
} from '../../../app';
import { Location } from '@angular/common';

class MockLocation {
    back(): void { }
};

class MockPublisherAccountService {
    getAccount(): Observable<any> { return null };
    updateAccountInformation(): Observable<boolean> { return of( true ) };
};

describe('AccountEditComponent', () => {
    let underTest: AccountEditComponent;
    const mockLocation: MockLocation = new MockLocation();
    const mockPublisherAccountService = new MockPublisherAccountService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
           ]
         });
    });

    beforeEach( inject( [Location, PublisherAccountService],
            (location: Location, publisherAccountService: PublisherAccountService) => {
        underTest = new AccountEditComponent(location, publisherAccountService);
    } ) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', fakeAsync(() => {
        // given
        const account = initAccount();
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( of( account ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();
        tick(50);

        // then
        expect( underTest.account ).toBe( account );
    }));

    it( 'Method update SHOULD call correct methods WHEN called', fakeAsync(() => {
        // given
        const account = initAccount();
        spyOn( mockPublisherAccountService, 'updateAccountInformation' ).and.returnValue( of( account ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockLocation, 'back' ).and.stub();
        

        // when
        underTest.update();
        tick(50);

        // then
        expect( mockLocation.back ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    }));

    function initAccount(): any {
        const individual = new Account();
        individual.firstName = "first";
        individual.lastName = "last";
        individual.email = "email@gmail.com";

        return individual;
    }

});
