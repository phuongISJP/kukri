import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Item, Site, totalFollowerLevels } from 'src/app/shared';
import { PopupConfiguration } from 'src/app/shared/models/popup';
import { Location } from '@angular/common';
import { slideInOutAnimation } from 'src/app/shared/animations';
@Component({
  templateUrl: './social-media-account-details.component.html',
  styleUrls: ['../social-media-accounts.component.css'],
  animations: [slideInOutAnimation],
  host: { '[@slideInOutAnimation]': '', }
})
export class SocialMediaAccountDetailsComponent implements OnInit {
  readonly site: Site = new Site();
  showDeleteAccountPopup: boolean = false;
  deleteAccountPopupConfiguration = new PopupConfiguration();
  isLoading = false;
  totalFollowers: string = "";
  constructor(private router: Router, private location: Location) {

  }
  ngOnInit() {
    this.site.id = 1;
    this.site.name = "John Doe";
    this.site.url = "https://facebook.com/johndoe";
    this.site.categories = [new Item("FINANCIAL SERVICES"), new Item("Beauty&Health")];
    this.site.totalFollowers = "LEVEL2";
    this.totalFollowers = totalFollowerLevels.find(level => level.level === this.site.totalFollowers).rank;
    this.site.categories = this.site.categories.sort((category1, category2) => {
      return category1.name.localeCompare(category2.name)
    });
  }
  redirectTo(id: string) {
    this.router.navigate(['/dashboard/account/social-media-accounts/edit/', id]);
  }

  private setDeleteAccountPopup() {
    this.showDeleteAccountPopup = true;
    this.deleteAccountPopupConfiguration.title = "Delete account";
    this.deleteAccountPopupConfiguration.actionConfirmationButtonName = "Delete account";
    this.deleteAccountPopupConfiguration.actionCancellationButtonName = "Cancel";
    this.deleteAccountPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
    this.deleteAccountPopupConfiguration.isActionConfirmationButtonLeft = false;
    this.deleteAccountPopupConfiguration.messageWithInnerHtml = 'Delete the <span class="font-weight-bold">"' + this.site.name + '"</span> account: <br> ' + this.site.url + '?';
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
