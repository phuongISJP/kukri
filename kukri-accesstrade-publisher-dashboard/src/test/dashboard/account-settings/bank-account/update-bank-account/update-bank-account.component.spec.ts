import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import { UpdateBankAccountComponent } from '../../../../../app/dashboard/account-settings/bank-account/update-bank-account/update-bank-account.component';
import { BankAccountService, CurrencyService, LocalizationService, Currency, ItemGroup, BankAccount, Item } from '../../../../../app';
import { Observable } from 'rxjs';

class MockRouter {
}

class MockBankAccountService {
    getBankAccount() {};
    listBank() {};
}

class MockCurrencyService {
    getAvailableCurrencies() {};
}

class MockLocalizationService {
    localize() {};
}

describe( 'UpdateBankAccountComponent Test', () => {
    let underTest: UpdateBankAccountComponent;
    const mockBankAccountService = new MockBankAccountService();
    const mockCurrencyService = new MockCurrencyService();
    const mockLocalizationService = new MockLocalizationService();
    const mockRouter = new MockRouter();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: CurrencyService, useValue: mockCurrencyService },
                { provide: LocalizationService, useValue: mockLocalizationService }
            ]
        } );
    } );

    beforeEach( inject( [Router, BankAccountService, CurrencyService, LocalizationService],
        ( router: Router, bankAccountService: BankAccountService, currencyService: CurrencyService,
                localizationService: LocalizationService) => {
            underTest = new UpdateBankAccountComponent( router, bankAccountService, currencyService, localizationService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct data without selected data WHEN bank account had not data', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        const banks: Item[] = [new Item( "name1", 1 ), new Item( "name2", 2 )];
        const currencies: Currency[] = [ new Currency( "code1", "name1" ), new Currency( "code2", "name2" ) ]
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( bankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( banks ) );
        spyOn( mockCurrencyService, 'getAvailableCurrencies' ).and.returnValue( Observable.of(currencies) );
        spyOn( underTest, 'checkOtherBank' ).and.stub();
        spyOn( mockLocalizationService, 'localize' ).and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.currencies.length ).toBe( 2 );
        expect( underTest.banks.length ).toBe( 2 );
        expect( underTest.checkOtherBank ).toHaveBeenCalled();
        expect( underTest.selectedCurrency ).toEqual( new ItemGroup(" ", undefined) );
        expect( underTest.selectedBank ).toEqual( new ItemGroup(" ", undefined) );
        expect( underTest.selectedBankAccountType ).toEqual( new ItemGroup(" ", undefined) );
    } );

    it( 'Method ngOnInit SHOULD set correct data with selected data WHEN bank account had data', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const selectedCurrency = new Currency( "code1", "name1" );
        bankAccount.currency = selectedCurrency;
        const banks: Item[] = [new Item( "name1", 1 ), new Item( "name2", 2 )];
        bankAccount.bankId = 2;
        const currencies: Currency[] = [ new Currency( "code1", "name1" ), new Currency( "code2", "name2" ) ]
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( bankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( banks ) );
        spyOn( mockCurrencyService, 'getAvailableCurrencies' ).and.returnValue( Observable.of(currencies) );
        spyOn( underTest, 'checkOtherBank' ).and.stub();
        spyOn( mockLocalizationService, 'localize' ).and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.currencies.length ).toBe( 2 );
        expect( underTest.banks.length ).toBe( 2 );
        expect( underTest.checkOtherBank ).toHaveBeenCalled();
        expect( underTest.selectedCurrency ).toEqual( new ItemGroup( "code1 - name1", "code1" ) );
        expect( underTest.selectedBank ).toEqual( new ItemGroup( "name2", 2 ) );
        expect( underTest.selectedBankAccountType ).toEqual( { name: "CURRENT", value: 1, items: [] } );
    } );

    it( 'Method ngOnInit SHOULD set undefined data WHEN selected currrency is not available with currencies ', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const selectedCurrency = new Currency( "code3", "name3" );
        bankAccount.currency = selectedCurrency;
        const banks: Item[] = [new Item( "name1", 1 ), new Item( "name2", 2 )];
        bankAccount.bankId = 2;
        const currencies: Currency[] = [ new Currency( "code1", "name1" ), new Currency( "code2", "name2" ) ]
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( bankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( banks ) );
        spyOn( mockCurrencyService, 'getAvailableCurrencies' ).and.returnValue( Observable.of(currencies) );
        spyOn( underTest, 'checkOtherBank' ).and.stub();
        spyOn( mockLocalizationService, 'localize' ).and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.currencies.length ).toBe( 2 );
        expect( underTest.banks.length ).toBe( 2 );
        expect( underTest.checkOtherBank ).toHaveBeenCalled();
        expect( underTest.selectedCurrency ).toEqual( new ItemGroup( " ", undefined ) );
        expect( underTest.selectedBank ).toEqual( new ItemGroup( "name2", 2 ) );
        expect( underTest.selectedBankAccountType ).toEqual( { name: "CURRENT", value: 1, items: [] } );
    } );

    it( 'Method ngOnInit SHOULD set undefined data WHEN selected bank is not available with banks ', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const selectedCurrency = new Currency( "code3", "name3" );
        bankAccount.currency = selectedCurrency;
        const banks: Item[] = [new Item( "name1", 1 ), new Item( "name2", 2 )];
        bankAccount.bankId = 3;
        const currencies: Currency[] = [ new Currency( "code1", "name1" ), new Currency( "code2", "name2" ) ]
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( bankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( banks ) );
        spyOn( mockCurrencyService, 'getAvailableCurrencies' ).and.returnValue( Observable.of(currencies) );
        spyOn( underTest, 'checkOtherBank' ).and.stub();
        spyOn( mockLocalizationService, 'localize' ).and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.currencies.length ).toBe( 2 );
        expect( underTest.banks.length ).toBe( 2 );
        expect( underTest.checkOtherBank ).toHaveBeenCalled();
        expect( underTest.selectedCurrency ).toEqual( new ItemGroup( " ", undefined ) );
        expect( underTest.selectedBank ).toEqual( new ItemGroup( " ", undefined ) );
        expect( underTest.selectedBankAccountType ).toEqual( { name: "CURRENT", value: 1, items: [] } );
    } );

    it( 'Method ngOnInit SHOULD set undefined data WHEN selected bank account type is not available with bank account types ', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT1";
        const selectedCurrency = new Currency( "code3", "name3" );
        bankAccount.currency = selectedCurrency;
        const banks: Item[] = [new Item( "name1", 1 ), new Item( "name2", 2 )];
        bankAccount.bankId = 3;
        const currencies: Currency[] = [ new Currency( "code1", "name1" ), new Currency( "code2", "name2" ) ]
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( bankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( banks ) );
        spyOn( mockCurrencyService, 'getAvailableCurrencies' ).and.returnValue( Observable.of(currencies) );
        spyOn( underTest, 'checkOtherBank' ).and.stub();
        spyOn( mockLocalizationService, 'localize' ).and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.currencies.length ).toBe( 2 );
        expect( underTest.banks.length ).toBe( 2 );
        expect( underTest.checkOtherBank ).toHaveBeenCalled();
        expect( underTest.selectedCurrency ).toEqual( new ItemGroup( " ", undefined ) );
        expect( underTest.selectedBank ).toEqual( new ItemGroup( " ", undefined ) );
        expect( underTest.selectedBankAccountType ).toEqual( new ItemGroup( " ", undefined ) );
    } );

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
} );
