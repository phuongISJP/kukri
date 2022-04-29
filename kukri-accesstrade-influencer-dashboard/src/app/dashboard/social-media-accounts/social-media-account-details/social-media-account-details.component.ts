import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Site, SiteService, totalFollowerLevels } from 'src/app/shared';
import { PopupConfiguration } from 'src/app/shared/models/popup';
import { Location } from '@angular/common';

@Component({
  templateUrl: './social-media-account-details.component.html',
  styleUrls: ['../social-media-accounts.component.css']
})
export class SocialMediaAccountDetailsComponent implements OnInit {
  titlePage: string;
  page = 'details';
  backHref: string = '/dashboard/account/social-media-accounts';
  site: Site = new Site();
  showDeleteAccountPopup: boolean = false;
  deleteAccountPopupConfiguration = new PopupConfiguration();
  isLoading: boolean = false;
  isFailed: boolean = false;
  isDeletionFailed: boolean = false;
  totalFollowers: string = "";
  currentSiteId: number;

  constructor(private router: Router,
    private siteService: SiteService,
    private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.getCurrentSiteIdFromPathParam();
    this.findSite();
  }

  findSite() {
    this.siteService.getSite(this.currentSiteId).subscribe(site => {
      this.site = site;
      this.totalFollowers = this.findTotalFollowerLevelRank();
      this.site.categories = this.site.categories.sort((category1, category2) => {
        return category1.name.localeCompare(category2.name)
      });
      this.titlePage = this.site.name;
    });
  }

  findTotalFollowerLevelRank() {
    const totalFollowerLevel = totalFollowerLevels.find(level => level.level === this.site.totalFollowerLevel)
    return totalFollowerLevel ? totalFollowerLevel.rank : '';
  }

  getCurrentSiteIdFromPathParam() {
    this.route.params.subscribe(params => {
      this.currentSiteId = params.accountId;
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

  confirmDeleateAccount(isDeletionConfirmed: boolean) {
    if (isDeletionConfirmed) {
      this.isLoading = true;
      this.siteService.deleteSite(this.currentSiteId).subscribe(
        (isDeleted: boolean) => {
          this.isFailed = false;
          this.isDeletionFailed = false;
          this.isLoading = false;
          this.showDeleteAccountPopup = false;
          this.router.navigate(['/dashboard/account/social-media-accounts']);
        },
        error => { this.isDeletionFailed = true; this.isLoading = false; this.showDeleteAccountPopup = false; }
      );
    } else {
      this.cancelDeletion();
    }
  }

  cancelDeletion() {
    this.showDeleteAccountPopup = false;
  }
  back(){
    this.router.navigate([this.backHref]);
  }
}
