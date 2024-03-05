import {Component, OnInit} from '@angular/core';
import {forkJoin} from 'rxjs';
import {
    Account,
    BankAccount,
    bankAccountNewPath,
    BankAccountService,
    BaseComponent,
    PublisherAccountService
} from 'src/app/shared';
import {Router} from '@angular/router';

@Component({
  templateUrl: './bank-account-details.component.html'
})
export class BankAccountDetailsComponent extends BaseComponent implements OnInit {
  bankAccount: BankAccount;
  account: Account;
  href: string;
  constructor( private bankAccountService: BankAccountService,
               private publisherAccountService: PublisherAccountService,
               private router: Router,
               ) {
      super();
      this.href = '/dashboard/account';
  }

  ngOnInit() {
      this.showLoader();
      this.publisherAccountService.accountSettingsChecking().subscribe((response: any) => {
          if (!response.isBankAccountValid) {
              this.router.navigate([bankAccountNewPath]);
          }
      });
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
