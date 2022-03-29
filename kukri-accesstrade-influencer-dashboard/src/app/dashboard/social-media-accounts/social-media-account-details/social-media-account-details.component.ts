import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SocialMediaAccount } from 'src/app/shared';
import { PopupConfiguration } from 'src/app/shared/models/popup';
import { Location } from '@angular/common';

@Component({
  selector: 'app-social-media-account-details',
  templateUrl: './social-media-account-details.component.html',
  styleUrls: ['../social-media-accounts.component.css']
})
export class SocialMediaAccountDetailsComponent implements OnInit {
  readonly account: SocialMediaAccount =
    new SocialMediaAccount(1, "John Doe", "https://facebook.com/johndoe", "0 ~ 999", ["E-commerce", "Health & Beauty", "Fashion"]);
  showDeleteAccountPopup: boolean = false;
  deleteAccountPopupConfiguration = new PopupConfiguration();
  isLoading = false;
  constructor(private router: Router, private location: Location) {

  }
  ngOnInit() {
  }
  redirectTo(id: string) {
    this.router.navigate(['/dashboard/social-media-accounts/edit/', id]);
  }

  private setDeleteAccountPopup() {
    this.showDeleteAccountPopup = true;
    this.deleteAccountPopupConfiguration.title = "Delete account";
    this.deleteAccountPopupConfiguration.actionConfirmationButtonName = "Delete account";
    this.deleteAccountPopupConfiguration.actionCancellationButtonName = "Cancel";
    this.deleteAccountPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
    this.deleteAccountPopupConfiguration.isActionConfirmationButtonLeft = false;
    this.deleteAccountPopupConfiguration.messageWithInnerHtml = 'Delete the <span class="font-weight-bold">"' + this.account.name + '"</span> account: <br> ' + this.account.url + '?';
  }

  processConfirmStatus() {
    this.showDeleteAccountPopup = false;
  }

  confirmPopup(confirmed: any) {
    if (confirmed) {
      this.processConfirmStatus();
    } else {
      this.showDeleteAccountPopup = false;
    }
  }

  delete() {
    this.setDeleteAccountPopup();
  }

  back() {
    this.location.back();
  }
}
