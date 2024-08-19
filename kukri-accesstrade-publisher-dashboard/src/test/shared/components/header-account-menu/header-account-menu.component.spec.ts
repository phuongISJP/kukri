import { HeaderAccountMenuComponent, IndividualAccount } from '../../../../app';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { inject, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { AccountState } from '../../../../app/store/states/account.state';

class MockStore {
    dispatch() {
    }

    select(): Observable<any> {
        return of( null);
    }
}

describe( 'HeaderAccountMenuComponent Test', () => {

    let underTest: HeaderAccountMenuComponent;
    const mockStore = new MockStore();
    const mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Store, useValue: mockStore },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [Store, Router],
        ( store: Store<AccountState>, router: Router ) => {
            underTest = new HeaderAccountMenuComponent( store, router );
        } ) );

    it('Method ngOnInit SHOULD call correct method WHEN called', () => {
        // given
        const accountSettingChecking = { isBankAccountValid: false };
        const accountDetails = new IndividualAccount();
        spyOn(mockStore, 'dispatch').and.returnValues(null, null);
        mockStore.select = jasmine.createSpy('select').and.returnValues(of(accountSettingChecking), of(accountDetails));

        // when
        underTest.ngOnInit();

        // then
        expect(mockStore.dispatch).toHaveBeenCalledTimes(2);
        expect(mockStore.select).toHaveBeenCalledTimes(2);
    });

    it('Method openMenu SHOULD emit true WHEN window width is less than 768', () => {
        // given
        spyOn(underTest.openAccountMenu, 'emit').and.stub();
        spyOnProperty(window, 'innerWidth').and.returnValue(767);

        // when
        underTest.openMenu();

        // then
        expect(underTest.openAccountMenu.emit).toHaveBeenCalledWith(true);
    });

    it('Method openMenu SHOULD not emit WHEN window width is 768 or more', () => {
        // given
        spyOn(underTest.openAccountMenu, 'emit');
        spyOnProperty(window, 'innerWidth').and.returnValue(768);

        // when
        underTest.openMenu();

        // then
        expect(underTest.openAccountMenu.emit).not.toHaveBeenCalled();
    });

    it('Method logout SHOULD navigate to sign-in page WHEN called', () => {
        // when
        underTest.logout();

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/sign-in']);
    });
} );
