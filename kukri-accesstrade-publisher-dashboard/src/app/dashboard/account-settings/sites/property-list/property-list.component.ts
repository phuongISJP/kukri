import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import {
    defaultPopupActionsButtonName,
    DeviceService,
    LocalizationService,
    localStorageName,
    PopupConfiguration,
    PropertyStatus,
    PropertyTabPaths,
    Site,
    SiteService,
    siteStatus
} from '../../../../shared';
import { MatDialog } from '@angular/material/dialog';
import {
    SavePropertyDialogComponent
} from '../save-property-dialog/save-property-dialog.component';
import { Store } from '@ngrx/store';
import { PropertiesState } from '../../../../store/states/properties.state';
import {
    deleteProperty,
    loadProperties,
    resetUpsertError
} from '../../../../store/actions/properties.actions';
import {
    selectDeletedProperty,
    selectDeleteError,
    selectLoadError,
    selectProperties,
    selectPropertiesLoading
} from '../../../../store/selectors/properties.selectors';
import { Subscription } from 'rxjs';

const localizationStringDeleteSite = 'Delete site {}';
const localizationDeleteSiteParameterName = 'siteToDelete';

@Component( {
    templateUrl: 'property-list.component.html',
    styleUrls: ['property-list.component.scss']
} )
export class PropertyListComponent implements OnInit, AfterViewInit, OnDestroy {
    sites: Site[];
    siteStatus = siteStatus;
    isLoading = false;
    isFailed = false;
    isDeletionFailed = false;
    isVisible = false;
    siteToDelete: Site = new Site();
    popupConfiguration = new PopupConfiguration();
    propertyStatus = PropertyStatus;
    pageSize = 10;
    pageIndex = 1;
    itemGroups: Site[][];
    currentPageItems: Site[];
    totalPages: number;
    subscription: Subscription[] = [];
    isMobile: boolean;
    protected readonly PropertyTabPaths = PropertyTabPaths;

    constructor(
        private siteService: SiteService,
        private localizationService: LocalizationService,
        private dialog: MatDialog,
        private store: Store<PropertiesState>,
        private deviceService: DeviceService
    ) {
    }

    ngOnInit() {
        this.initSiteToDelete();
        this.store.dispatch( loadProperties() );
        this.subscription.push( this.store.select( selectProperties ).subscribe( ( properties ) => {
            this.sites = properties;
            this.splitArrayIntoPages();
        } ) );
        this.subscription.push( this.store.select( selectPropertiesLoading ).subscribe( ( isLoading ) => {
            this.isLoading = isLoading;
        } ) );
        this.subscription.push( this.store.select( selectDeletedProperty ).subscribe( (deletedPropertyId) => {
            if (deletedPropertyId) {
                this.splitArrayIntoPages();
                this.refreshCurrentSiteIdAfterDeleted();
                this.initSiteToDelete();
                this.pageChanged(1);
            }
        } ) );
        this.subscription.push( this.store.select( selectLoadError ).subscribe( ( response ) => {
            this.isFailed = response;
        } ) );
        this.subscription.push( this.store.select( selectDeleteError ).subscribe( ( response ) => {
            this.isDeletionFailed = response;
        } ) );
    }

    ngAfterViewInit() {
        this.subscription.push( this.deviceService.isMobile$.subscribe( ( isMobile ) => {
            this.isMobile = isMobile;
        } ) );
    }

    ngOnDestroy() {
        this.subscription.forEach( ( subscription ) => {
            subscription.unsubscribe();
        } );
    }

    setPopupConfiguration() {
        this.popupConfiguration.title = 'Confirmation';
        this.popupConfiguration.actionCancellationButtonName = defaultPopupActionsButtonName.cancellation;
        this.popupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.deletion;
        this.popupConfiguration.isActionConfirmationButtonLeft = false;
        let message: { [key: string]: string } = {};
        message[localizationDeleteSiteParameterName] = this.siteToDelete.name;
        this.localizationService.localizeWithParameters( localizationStringDeleteSite, message ).subscribe(
            ( localizedString: string ) => {
                this.popupConfiguration.message = localizedString;
                this.isVisible = true;
            }
        );
    }

    confirmDeletion( id: number ) {
        for ( let i: number = 0; i < this.sites.length; i++ ) {
            if ( this.sites[i].id == id ) {
                this.siteToDelete = this.sites[i];
                break;
            }
        }
        this.setPopupConfiguration();
    }

    confirmPopup( isDeletionConfirmed: boolean ) {
        this.isVisible = false;
        const propertyId = this.siteToDelete.id;
        if ( isDeletionConfirmed ) {
            this.store.dispatch( deleteProperty( { propertyId } ) );
        } else {
            this.cancelDeletion();
        }
    }

    cancelDeletion() {
        this.initSiteToDelete();
    }

    splitArrayIntoPages() {
        this.itemGroups = [];
        if ( this.sites && this.sites.length > 0 ) {
            this.sites.forEach( ( item, index ) => {
                const pageIndex = Math.floor( index / this.pageSize );
                if ( !this.itemGroups[pageIndex] ) {
                    this.itemGroups[pageIndex] = [];
                }
                this.itemGroups[pageIndex].push( item );
            } );
            this.currentPageItems = this.itemGroups[0];
            this.totalPages = this.itemGroups.length;
        }
    }

    initSiteToDelete(): void {
        this.siteToDelete = new Site();
    }

    private refreshCurrentSiteIdAfterDeleted() {
        localStorage.removeItem( localStorageName.currentSiteId );
        if ( this.sites.length > 0 ) {
            for ( let i: number = 0; i < this.sites.length; i++ ) {
                if ( this.sites[i].status == this.siteStatus.approved ) {
                    this.siteService.setCurrentSiteId( this.sites[i].id );
                    break;
                }
            }
        }
    }

    openCreateNewDialog() {
        this.store.dispatch( resetUpsertError() );
        const mobileConfig = {
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            panelClass: 'mobile-dialog-container'
        };
        const config = this.isMobile ? mobileConfig : {
            width: '60%',
            height: 'auto',
            maxWidth: '60%',
            maxHeight: 'auto',
            disableClose: true,
            panelClass: 'desktop-dialog-container'
        };
        this.dialog.open( SavePropertyDialogComponent, this.isMobile ? mobileConfig : config );
    }

    pageSizeChange( $event: number ) {
        this.pageSize = $event;
        this.splitArrayIntoPages();
        this.currentPageItems = this.itemGroups[0];
    }

    pageChanged( page: number ) {
        this.pageIndex = page;
        this.splitArrayIntoPages();
        this.currentPageItems = this.itemGroups[page - 1];
    }
}
