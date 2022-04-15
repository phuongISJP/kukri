import { Component, Input} from '@angular/core';
import { forkJoin } from 'rxjs';
import { Location } from '@angular/common';
import {
  BankAccount,
  BankAccountService,
  bankAccountTypes,
  BaseComponent,
  Item
} from 'src/app/shared';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bank-account-form',
  templateUrl: './bank-account-form.component.html'
})
export class BankAccountFormComponent extends BaseComponent {
  bankAccount?: BankAccount = new BankAccount();
  bankSelector: Item<string>[] = [];
  selectedBank: Item<string> = new Item<string>();
  bankAccountTypeSelector: Item<number>[] = bankAccountTypes;
  selectedBankAccountType: Item<string> = new Item<string>();
  isBankAccountFullFilled: boolean = false;
  initialValue: BankAccount= new BankAccount();
  @Input() page: string;

  constructor(private location: Location,
    private bankAccountService: BankAccountService,
    private router: Router) {
    super();
  }

  ngOnInit() {
    this.showLoader();
    forkJoin([this.bankAccountService.getBankAccount(),
    this.bankAccountService.listBank()]
    ).subscribe(data => {
      this.bankAccount = data[0];
      this.bankAccountTypeSelector.forEach(accountType => {
        if (accountType.name == this.bankAccount.accountType) {
          this.selectedBankAccountType = new Item<string>(accountType.name, accountType.value + '');
        }
      });

      this.bankSelector = data[1];
      for (let bank of this.bankSelector) {
        if (this.bankAccount.bankId == parseInt(bank.value)) {
          this.selectedBank = bank;
        }
      }
      this.isBankAccountFullFilled = this.isFullFilled(this.bankAccount);
      this.initialValue = Object.assign({}, this.bankAccount);
      this.hideLoader();
    },
      error => {
        this.hideLoader();
      });
  }

  onBankChanged(selectedBank: Item<string>) {
    this.selectedBank = selectedBank;
  }

  onBankAccountTypeChanged(selectedBankAccountType: Item<string>) {
    this.selectedBankAccountType = selectedBankAccountType;
  }

  isFullFilled(bankAccount: BankAccount) {
    return !!(bankAccount.bankName && bankAccount.branchName && bankAccount.accountType
      && bankAccount.accountHolderName && bankAccount.accountNumber);
  }

  update() {
    this.showLoader();
    this.bankAccount.bankId = Number(this.selectedBank.value);
    this.bankAccount.accountType = this.selectedBankAccountType.name;

    this.bankAccountService.updateBankAccount(this.prepareFormData()).subscribe(
      (isBankAccountUpdated: boolean) => {
        this.hideLoader();
        if (isBankAccountUpdated) {
          this.router.navigate(['/dashboard/account/bank-account/details']);
        }
      },
      error => {
        this.hideLoader();
      }
    );
  }

  prepareFormData(): FormData {
    let formData: FormData = new FormData();
    formData.append('_content', JSON.stringify(this.bankAccount));
    formData.append('_content_type', 'application/json');
    return formData;
  }

  public back() {
    this.location.back();
  }

  hasChange() {
    this.bankAccount.bankId = Number(this.selectedBank.value);
    this.bankAccount.accountType = this.selectedBankAccountType.name;
    let haschange = false;
    Object.keys(this.bankAccount).forEach(key => {
      if (this.bankAccount[key] != this.initialValue[key]) {
        haschange = true;
      }
    });
    return haschange;
  }
}
