import { Component } from '@angular/core';
import { siteStatus, defaultPopupActionsButtonName, localStorageName } from "../../../../shared/constants";
import { Site, PopupConfiguration } from "../../../../shared/models";
import { SiteService, LocalizationService } from '../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';

const localizationStringDeleteSite: string = "Delete site {}";
const localizationDeleteSiteParameterName: string = "siteToDelete";

@Component({
templateUrl: 'list-sites.component.html'
})
export class ListSiteComponent {
  sites: Site[];
  siteStatus = siteStatus;
  isLoading: boolean;
  isFailed: boolean;
  isDeletionFailed: boolean;
  isVisible = false;
  siteToDelete: Site = new Site();
  popupConfiguration = new PopupConfiguration();


  constructor(private siteService: SiteService, private translate: TranslateService, private localizationService: LocalizationService) { }

  ngOnInit() {
    this.isLoading = true;
    this.isFailed = false;
    this.isDeletionFailed = false;

    this.initSiteToDelete();
    this.siteService.listSites().subscribe(
      (sites: Site[]) => { this.sites = sites; this.isLoading = false; },
      error => { this.isFailed = true; this.isLoading = false; }
    );
  }

  setPopupConfiguration() {
    this.popupConfiguration.title = "Confirmation";
    this.popupConfiguration.actionCancellationButtonName = defaultPopupActionsButtonName.cancellation;
    this.popupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.deletion;
    this.popupConfiguration.isActionConfirmationButtonLeft = false;
    let message: {[key:string] : string } = {};
    message[localizationDeleteSiteParameterName] = this.siteToDelete.name;
    this.localizationService.localizeWithParameters(localizationStringDeleteSite, message).subscribe(
        (localizedString: string) => {this.popupConfiguration.message = localizedString; this.isVisible = true;}
    );
  }

  confirmDeletion(id: number) {
    for (let i: number = 0; i < this.sites.length; i++) {
      if (this.sites[i].id == id) {
        this.siteToDelete = this.sites[i];
        break;
      }
    }
    this.setPopupConfiguration();
  }

  confirmPopup(isDeletionConfirmed: boolean) {
    this.isVisible = false;
    if (isDeletionConfirmed) {
      this.processDeletion();
    } else {
      this.cancelDeletion();
    }
  }

  cancelDeletion() {
    this.initSiteToDelete();
  }

  processDeletion() {
    this.isLoading = true;

    this.siteService.deleteSite(this.siteToDelete.id).subscribe(
      (isDeleted: boolean) => {
        this.isLoading = true;
        this.isFailed = false;
        this.isDeletionFailed = false;

        for (let i: number = 0; i < this.sites.length; i++) {
          if (this.sites[i].id == this.siteToDelete.id) {
            this.sites.splice(i, 1);
            break;
          }
        }
        this.refreshCurrentSiteIdAfterDeleted();
        this.initSiteToDelete();
        this.isLoading = false;
      },
      error => { this.isDeletionFailed = true; this.isLoading = false; }
    );
  }

  private initSiteToDelete(): void {
    this.siteToDelete = new Site();
  }

  private refreshCurrentSiteIdAfterDeleted(){
    localStorage.removeItem(localStorageName.currentSiteId);
    if (this.sites.length > 0) {
      for ( let i: number = 0; i < this.sites.length; i++ ) {
        if ( this.sites[i].status == this.siteStatus.approved ) {
          this.siteService.setCurrentSiteId( this.sites[i].id );
          break;
        }
      }
    }
  }

}