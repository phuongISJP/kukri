import { DOCUMENT } from '@angular/common';
import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { HeaderComponent } from '../../../../app/shared/components/header/header.component';
import { BankAccountService } from '../../../../app/shared/services';
import { BankAccount, MenuItem } from '../../../../app/shared/models';
import { Router } from '@angular/router';

export class MockDocument {
    getElementById(): void { }
};
export class MockRouter {
    navigate(): void { }
};
class MockBankAccountService {
    getBankAccount(): Observable<BankAccount> { return null };
};

describe('HeaderComponent', () => {
    let underTest: HeaderComponent;
    const mockRouter: MockRouter = new MockRouter();
    const mockDocument: MockDocument = new MockDocument();
    const mockBankAccountService = new MockBankAccountService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: DOCUMENT, useValue: mockDocument },
                { provide: Router, useValue: mockRouter },
                { provide: BankAccountService, useValue: mockBankAccountService },
           ]
         });
    });
 
    beforeEach( inject( [DOCUMENT, Router, BankAccountService],
            (document: Document, router:Router, bankAccountService: BankAccountService) => {
        underTest = new HeaderComponent(document, router, bankAccountService);
    } ) );

    it( 'Method ngOnInit SHOULD set menu badge to true WHEN bank account is not full filled', () => {
        // given
        const expectedBankAccount = initBankAccount();
        expectedBankAccount.branchName = '';
        const expectedMenuItems = [
                                   new MenuItem( 'Home', 'ti-home', '/dashboard', false ),
                                   new MenuItem( 'Search', 'ti-search', '/dashboard/product-search', false ),
                                   new MenuItem( 'Report', 'ti-bar-chart', '/dashboard/reports', false ),
                                   new MenuItem( 'Account', 'ti-user', '/dashboard/bank-account', true )
                               ];
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        
        // when
        underTest.ngOnInit();

        // then
        expect( underTest.menus ).toEqual( expectedMenuItems );
    });
    
    it( 'Method ngOnInit SHOULD set menu badge to false WHEN bank account is full filled', () => {
        // given
        const expectedBankAccount = initBankAccount();
        const expectedMenuItems = [
                                   new MenuItem( 'Home', 'ti-home', '/dashboard', false ),
                                   new MenuItem( 'Search', 'ti-search', '/dashboard/product-search', false ),
                                   new MenuItem( 'Report', 'ti-bar-chart', '/dashboard/reports', false ),
                                   new MenuItem( 'Account', 'ti-user', '/dashboard/bank-account', false )
                               ];
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        
        // when
        underTest.ngOnInit();

        // then
        expect( underTest.menus ).toEqual( expectedMenuItems );
    });
    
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
});
