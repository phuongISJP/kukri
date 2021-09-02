import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    BankAccountEditorComponent,
    BankAccountService,
    BankAccount,
    Item
} from '../../../app';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

export class MockLocation {
    back(): void { }
};

class MockBankAccountService {
    getBankAccount(): Observable<BankAccount> { return null };
    listBank(): Observable<Item<string>[]> { return null };
    updateBankAccount(): Observable<boolean> { return null };
};

describe('BankAccountEditorComponent', () => {
    let underTest: BankAccountEditorComponent;
    const mockLocation: MockLocation = new MockLocation();
    const mockBankAccountService = new MockBankAccountService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: Location, useValue: mockLocation },
           ]
         });
    });
 
    beforeEach( inject( [Location, BankAccountService],
            (location: Location, bankAccountService: BankAccountService) => {
        underTest = new BankAccountEditorComponent(location, bankAccountService);
    } ) );

    it( 'Method ngOnInit SHOULD set correct product details WHEN APIs call is successful', () => {
        // given
        const expectedBankAccount = initBankAccount();
        const expectBankSelector = initBankSelector();
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( expectBankSelector ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.bankAccount ).toEqual( expectedBankAccount );
        expect( underTest.bankSelector ).toEqual( expectBankSelector );
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });
    
    it( 'Method ngOnInit SHOULD set selectedBankAccountType and selectedBank WHEN bank and account type are available', () => {
        // given
        const expectedBankAccount = initBankAccount();
        const expectBankSelector = initBankSelector();
        const expectedBank = new Item<string>(expectedBankAccount.bankName,expectedBankAccount.bankId+'');
        const expectedBankAccountType = new Item<string>('SAVINGS', '2');
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( expectBankSelector ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.selectedBank ).toEqual( expectedBank );
        expect( underTest.selectedBankAccountType ).toEqual( expectedBankAccountType );
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method onBankChanged SHOULD set selectedBank WHEN called with given parametor', () => {
        // given
        const expected = new Item<string>('Bank2', '2');
        const currentBank = new Item<string>('Bank1', '1');
        underTest.selectedBank = currentBank;

        // when
        underTest.onBankChanged(expected);

        // then
        expect( underTest.selectedBank ).toEqual( expected );
    });

    it( 'Method onBankAccountTypeChanged SHOULD set selectedBankAccountType WHEN called with given parametor', () => {
        // given
        const expected = new Item<string>('SAVINGS', '2');
        const currentBankAccountType = new Item<string>('CURRENT', '1');
        underTest.selectedBankAccountType = currentBankAccountType;

        // when
        underTest.onBankAccountTypeChanged(expected);

        // then
        expect( underTest.selectedBankAccountType ).toEqual( expected );
    });

    it( 'Method update SHOULD navigate to previous page and hide loader WHEN update API is success', () => {
        // given
        const expectedBankAccount = initBankAccount();
        spyOn( mockBankAccountService, 'updateBankAccount' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'back' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.back ).toHaveBeenCalled();
    });

    it( 'Method update SHOULD not navigate to previous page and hide loader WHEN update API is not success', () => {
        // given
        const expectedBankAccount = initBankAccount();
        spyOn( mockBankAccountService, 'updateBankAccount' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'back' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.back ).not.toHaveBeenCalled();
    });

    it( 'Method prepareFormData SHOULD return correct formData WHEN called', () => {
        // given
        const bankAccount = initBankAccount();
        const expected: FormData = new FormData();
        expected.append( '_content', JSON.stringify( bankAccount ) );
        expected.append( '_content_type', 'application/json' );
        underTest.bankAccount = bankAccount;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'back' ).and.stub();

        // when
        const actual = underTest.prepareFormData();

        // then
        expect( actual ).toEqual(expected);
    });

    it( 'Method back SHOULD move to the previous page WHEN called', () => {
        // given
        spyOn( mockLocation, 'back' ).and.stub();

        // when
        underTest.back();

        // then
        expect( mockLocation.back ).toHaveBeenCalledWith();
    });

    it( 'Method validateZipCode SHOULD set isNumericZipCode as true and isOverMaxZipCodeLength as false WHEN zipCode is null', () => {
        // given
        underTest.bankAccount.zipCode = null;
        underTest.isNumericZipCode = false;
        underTest.isOverMaxZipCodeLength = true;

        // when
        underTest.validateZipCode();

        // then
        expect( underTest.isNumericZipCode ).toBeTruthy();
        expect( underTest.isOverMaxZipCodeLength ).toBeFalsy();
    } );

    it( 'Method validateZipCode SHOULD set isNumericZipCode as true and isOverMaxZipCodeLength as false WHEN zipCode is numeric and length is not over the max length', () => {
        // given
        underTest.bankAccount.zipCode = '123465';
        underTest.isNumericZipCode = false;
        underTest.isOverMaxZipCodeLength = true;

        // when
        underTest.validateZipCode();

        // then
        expect( underTest.isNumericZipCode ).toBeTruthy();
        expect( underTest.isOverMaxZipCodeLength ).toBeFalsy();
    } );

    it( 'Method validateZipCode SHOULD set isNumericZipCode as true and isOverMaxZipCodeLength as true WHEN zipCode is numeric and length is over the max length', () => {
        // given
        underTest.bankAccount.zipCode = '123465678910';
        underTest.isNumericZipCode = false;
        underTest.isOverMaxZipCodeLength = false;

        // when
        underTest.validateZipCode();

        // then
        expect( underTest.isNumericZipCode ).toBeTruthy();
        expect( underTest.isOverMaxZipCodeLength ).toBeTruthy();
    } );

    it( 'Method validateZipCode SHOULD set isNumericZipCode as false WHEN zipCode is negative', () => {
        // given
        underTest.bankAccount.zipCode = '-123465';
        underTest.isNumericZipCode = true;
        underTest.isOverMaxZipCodeLength = true;

        // when
        underTest.validateZipCode();

        // then
        expect( underTest.isNumericZipCode ).toBeFalsy();
        expect( underTest.isOverMaxZipCodeLength ).toBeFalsy();
    } );

    it( 'Method validateZipCode SHOULD set isNumericZipCode as false WHEN zipCode is decimal', () => {
        // given
        underTest.bankAccount.zipCode = '3.141562';
        underTest.isNumericZipCode = true;
        underTest.isOverMaxZipCodeLength = true;

        // when
        underTest.validateZipCode();

        // then
        expect( underTest.isNumericZipCode ).toBeFalsy();
        expect( underTest.isOverMaxZipCodeLength ).toBeFalsy();
    } );

    it( 'Method validateZipCode SHOULD set isNumericZipCode as false WHEN zipCode is hexadecimal numerical system', () => {
        // given
        underTest.bankAccount.zipCode = '0xFF';
        underTest.isNumericZipCode = true;
        underTest.isOverMaxZipCodeLength = true;

        // when
        underTest.validateZipCode();

        // then
        expect( underTest.isNumericZipCode ).toBeFalsy();
        expect( underTest.isOverMaxZipCodeLength ).toBeFalsy();
    } );

    it( 'Method validateZipCode SHOULD set isNumericZipCode as false WHEN zipCode is exponential ', () => {
        // given
        underTest.bankAccount.zipCode = '8e5';
        underTest.isNumericZipCode = true;
        underTest.isOverMaxZipCodeLength = true;

        // when
        underTest.validateZipCode();

        // then
        expect( underTest.isNumericZipCode ).toBeFalsy();
        expect( underTest.isOverMaxZipCodeLength ).toBeFalsy();
    } );

    function initBankAccount(): BankAccount {
        const bankAccount = new BankAccount();
        bankAccount.bankId = 1;
        bankAccount.bankName = "Bank1";
        bankAccount.branchName = "cipulir";
        bankAccount.accountType = "SAVINGS";
        bankAccount.accountHolderName = "iqbal mukmin";
        bankAccount.accountNumber = "47605962945";
        return bankAccount;
    }
    function initBankSelector(): Item<string>[] {
        const bank1 = new Item<string>('Bank1', '1');
        const bank2 = new Item<string>('Bank2', '2');
        const bank3 = new Item<string>('Bank3', '3');
        
        return [bank1, bank2, bank3];
    }
});
