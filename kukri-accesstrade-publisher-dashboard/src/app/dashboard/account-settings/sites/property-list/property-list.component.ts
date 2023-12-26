import {Component, OnInit} from '@angular/core';
import {
  siteStatus,
  defaultPopupActionsButtonName,
  localStorageName, PropertyStatus, PropertyTabs, PropertyTabIndexes, PropertyTabPaths

} from "../../../../shared";
import { Site, PopupConfiguration } from "../../../../shared/models";
import { SiteService, LocalizationService } from '../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';

const localizationStringDeleteSite = 'Delete site {}';
const localizationDeleteSiteParameterName = 'siteToDelete';

@Component({
templateUrl: 'property-list.component.html'
})
export class PropertyListComponent implements OnInit {


  constructor(private siteService: SiteService, private translate: TranslateService, private localizationService: LocalizationService) { }
  sites: Site[];
  siteStatus = siteStatus;
  isLoading: boolean;
  isFailed: boolean;
  isDeletionFailed: boolean;
  isVisible = false;
  siteToDelete: Site = new Site();
  popupConfiguration = new PopupConfiguration();
  propertyStatus = PropertyStatus;
  protected readonly PropertyTabPaths = PropertyTabPaths;

  ngOnInit() {
    this.isLoading = true;
    this.isFailed = false;
    this.isDeletionFailed = false;

    this.initSiteToDelete();
    this.siteService.currentSites.subscribe(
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
        this.sites.splice(this.sites.indexOf(this.siteToDelete), 1);
        this.refreshCurrentSiteIdAfterDeleted();
        this.initSiteToDelete();
        this.isLoading = false;
        this.siteService.reloadSites();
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
