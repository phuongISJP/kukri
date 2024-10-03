import {inject, TestBed} from '@angular/core/testing';
import {Observable, of} from 'rxjs';
import {
    Account,
    AccountInfoComponent,
    BankAccount,
    BankAccountService,
    CountryService,
    CryptoService,
    LocalStorageService,
    PublisherAccountService,
    ReferralService
} from '../../../app';

export class MockLocation {
    back(): void {
    }
};

class MockPublisherAccountService {
    getAccount(): Observable<any> {
        return null
    };

    getSsoToken(): Observable<string> {
        return null
    };

    generateSingleSignOnKey(): Observable<String> {
        return null;
    };

    accountSettingsChecking(): Observable<any> {
        return null;
    }
};

class MockBankAccountService {
    getBankAccount(): Observable<BankAccount> {
        return null
    };
};

class MockCountryService {
    getPublisherCountryCode(): any {
    }
}

class MockLocalStorageService {
    getBooleanItem(key: string): boolean {
        return true;
    }
}

class MockReferralService {
    isReferralAvailable(): Observable<boolean> {
        return of(false);
    }
}

class MockCryptoService {
    decryptAES256(encryptedMessage: string, key: string, iv: string): string {
        return null;
    }
}

describe('AccountInfoComponent', () => {
    let underTest: AccountInfoComponent;

    const mockLocation: MockLocation = new MockLocation();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockBankAccountService = new MockBankAccountService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockReferralService: MockReferralService = new MockReferralService();
    const mockCryptoService: MockCryptoService = new MockCryptoService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: ReferralService, useValue: mockReferralService },
                { provide: CryptoService, useValue: mockCryptoService }
           ]
         });
    });

    beforeEach(
        inject(
            [
                BankAccountService,
                PublisherAccountService,
                CountryService,
                LocalStorageService,
                ReferralService,
                CryptoService
            ],
            (
                bankAccountService: BankAccountService,
                publisherAccountService: PublisherAccountService,
                countryService: CountryService,
                localStorageService: LocalStorageService,
                referralService: ReferralService,
                cryptoService: CryptoService,
            ) => {
        underTest = new AccountInfoComponent(
                bankAccountService,
                publisherAccountService,
                countryService,
                localStorageService,
                referralService,
                cryptoService);
    } ) );

    it( 'Method ngOnInit SHOULD set correct product details WHEN API call is successful', () => {
        // given
        const expectedAccount = initAccount();
        const expectedBankAccount = initBankAccount();
        const ssoToken = 'token';
        const mockCheckingAccount = {
            isBankAccountValid: true,
        };
        const decryptedToken = 'email:authorization:false';
        const newGeneratedToken = 'newGeneratedToken';
        underTest.isBankAccountFullFilled = mockCheckingAccount.isBankAccountValid;
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( of( expectedAccount ) );
        spyOn( mockPublisherAccountService, 'getSsoToken' ).and.returnValue( of( ssoToken ) );
        spyOn( mockPublisherAccountService, 'accountSettingsChecking' ).and.returnValue( of( mockCheckingAccount ) );
        spyOn( underTest, 'generateSuperLoginLinks' ).and.stub();
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( true );
        spyOn( mockReferralService, 'isReferralAvailable' ).and.returnValue( of( true ) );
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( ssoToken );
        spyOn( underTest, 'generateToken' ).and.returnValue( ssoToken );

        // when
        underTest.ngOnInit();

        // then
        expect( mockPublisherAccountService.getAccount ).toHaveBeenCalled();
        expect( mockPublisherAccountService.getSsoToken ).toHaveBeenCalled();
        expect( mockPublisherAccountService.accountSettingsChecking ).toHaveBeenCalled();
        expect( underTest.isBankAccountFullFilled ).toBeTruthy();
        expect( underTest.account ).toEqual( expectedAccount );
        expect( underTest.isSingleSignOn ).toBeTruthy();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.generateSuperLoginLinks ).toHaveBeenCalled();
        expect( underTest.isReferralAvailable ).toBeTruthy();

    });

    it( 'Method generateSuperLoginLinks SHOULD set correct data WHEN API call is successful', () => {
        // given
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        const expectedCoursesLink = `https://academy.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&redirect=courses`;
        const expectedSuperPointPageLink = `https://superpoint.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&country=sg`;
        spyOn( mockPublisherAccountService, 'generateSingleSignOnKey' ).and.returnValue( of( expectedAes256Secret ) );
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( of( 'SG' ) );
        spyOn( underTest, 'getSuperPointPageLink' ).and.returnValue( 'https://superpoint.accesstrade.global/autologin.php?secret=' );

        // when
        underTest.generateSuperLoginLinks();

        // then
        expect( underTest.coursesLink ).toEqual( expectedCoursesLink );
        expect( underTest.superPointPageLink ).toEqual( expectedSuperPointPageLink );
    });

    function initAccount(): any {
        const individual = new Account();
        individual.firstName = 'first';
        individual.lastName = 'last';
        individual.email = 'email@gmail.com';

        return individual;
    }

    function initBankAccount(): BankAccount {
        const bankAccount = new BankAccount();
        bankAccount.bankName = 'BII';
        bankAccount.branchName = 'cipulir';
        bankAccount.accountType = 'SAVING';
        bankAccount.accountHolderName = 'iqbal mukmin';
        bankAccount.accountNumber = '47605962945';
        return bankAccount;
    }

});
