import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Account, BaseComponent, PublisherAccountService } from 'src/app/shared';

@Component({
  selector: 'app-account-edit',
  templateUrl: './account-edit.component.html',
  styleUrls: ['./account-edit.component.css']
})
export class AccountEditComponent extends BaseComponent implements OnInit {
  account: Account = new Account();
  currentAccount: Account = new Account();
  readonly noImagePath = 'assets/images/no-image-camera-icon.png';

  constructor(private location: Location,
    private publisherAccountService: PublisherAccountService) {
    super();
  }

  ngOnInit() {
    this.showLoader();
    this.publisherAccountService.getAccount().subscribe(account => {
      this.account = account;
      this.currentAccount = {...account};
      this.hideLoader();
    },
    error => {
        this.hideLoader();
    });
  }

  update() {
    this.showLoader();
    this.publisherAccountService.updateAccountInformation(this.account).subscribe(result => {
      this.hideLoader();
      this.location.back();
    },
    error => {
      this.hideLoader();
    });
  }

  hasChanged(): boolean {
    return this.account.firstName != this.currentAccount.firstName
        || this.account.lastName != this.currentAccount.lastName
        || this.account.phoneNumber != this.currentAccount.phoneNumber;
  }
}
