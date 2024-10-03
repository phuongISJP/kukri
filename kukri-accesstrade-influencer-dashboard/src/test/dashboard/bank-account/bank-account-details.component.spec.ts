import {TestBed, inject} from '@angular/core/testing';
import {Observable, of} from 'rxjs';
import {
    BankAccountService,
    PublisherAccountService,
    BankAccount,
    Account,
} from '../../../app';
import {
    BankAccountDetailsComponent
} from 'src/app/dashboard/bank-account/bank-account-details/bank-account-details.component';
import {Router} from '@angular/router';

class MockPublisherAccountService {
    getAccount(): Observable<any> {
        return null;
    }

    accountSettingsChecking(): Observable<any> {
        return null;
    }
}

class MockBankAccountService {
    getBankAccount(): Observable<BankAccount> {
        return null;
    }
}

describe('BankAccountDetailsComponent', () => {
    let underTest: BankAccountDetailsComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockBankAccountService = new MockBankAccountService();
    const mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    beforeEach(() => {
        // @ts-ignore
        TestBed.configureTestingModule({
            providers: [
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: PublisherAccountService, useValue: mockPublisherAccountService},
                {provide: Router, useValue: mockRouter}
            ]
        });
    });

    beforeEach(inject([BankAccountService, PublisherAccountService, Router],
        (bankAccountService: BankAccountService, publisherAccountService: PublisherAccountService, router: Router) => {
            underTest = new BankAccountDetailsComponent(bankAccountService, publisherAccountService, router);
        }));

    it('Method ngOnInit SHOULD set correct product details WHEN API call is successful', () => {
        // given
        const mockChecking = {
            isBankAccountValid: true
        };
        const expectedAccount = initAccount();
        const expectedBankAccount = initBankAccount();
        spyOn(mockPublisherAccountService, 'getAccount').and.returnValue(of(expectedAccount));
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(of(expectedBankAccount));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(of(mockChecking));

        // when
        underTest.ngOnInit();

        // then
        expect(mockPublisherAccountService.accountSettingsChecking).toHaveBeenCalled();
        expect(underTest.account).toEqual(expectedAccount);
        expect(underTest.bankAccount).toEqual(expectedBankAccount);
        expect(underTest.hideLoader).toHaveBeenCalled();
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
