import { Component} from '@angular/core';
import { forkJoin } from 'rxjs';
import { Account, BankAccount, BankAccountService, BaseComponent, CountryService, PublisherAccountService } from 'src/app/shared';

@Component({
  templateUrl: './bank-account-details.component.html'
})
export class BankAccountDetailsComponent extends BaseComponent {
  bankAccount: BankAccount;
  account: Account;
  href: string;
  constructor( private bankAccountService: BankAccountService,
               private publisherAccountService: PublisherAccountService) { 
      super();
      this.href = '/dashboard/account';
  }

  ngOnInit() {
      this.showLoader();
      forkJoin( [
          this.publisherAccountService.getAccount(),
          this.bankAccountService.getBankAccount()
      ] ).subscribe(
          ( [account, bankAccount] ) => {
              this.account = account;
              this.bankAccount = bankAccount;
              this.hideLoader();
          },
          error => {
              this.hideLoader();
          });
  }
}
