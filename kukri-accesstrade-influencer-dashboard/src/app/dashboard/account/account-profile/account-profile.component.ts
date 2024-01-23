import { AuthService } from './../../../shared/services/common/auth.service';
import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Account, BaseComponent, PublisherAccountService } from 'src/app/shared';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account-profile',
  templateUrl: './account-profile.component.html',
  styleUrls: ['./account-profile.component.css']
})
export class AccountProfileComponent extends BaseComponent implements OnInit {
  account: Account;
  readonly noImagePath = 'assets/images/no-image-camera-icon.png';

  constructor(private location: Location,
              private router: Router,
              private publisherAccountService: PublisherAccountService,
              private authService: AuthService) {
      super();
  }

  ngOnInit() {
    this.showLoader();
    this.publisherAccountService.getAccount().subscribe(account => {
      this.account = account;
      this.hideLoader();
    },
    error => {
        this.hideLoader();
    });
  }

  back() {
    this.location.back();
  }

  signOut() {
    this.authService.signOut();
    this.reloadPage();
    this.router.navigate(['/sign-in']);
  }

  reloadPage() {
    location.reload();
  }
}
