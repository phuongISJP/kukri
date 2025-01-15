import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DeviceService, NONE_VALUE, PropertyTabPaths, Site, SiteService } from '../../../../shared';
import { SavePropertyDialogComponent } from '../save-property-dialog/save-property-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { PropertiesState } from '../../../../store/states/properties.state';
import { Store } from '@ngrx/store';
import { resetUpsertError } from '../../../../store/actions/properties.actions';
import { Subscription } from 'rxjs/Subscription';

@Component( {
    templateUrl: 'property-details.component.html',
    styleUrls: ['property-details.component.scss']
} )

export class PropertyDetailsComponent implements OnInit, AfterViewInit, OnDestroy {

    site: Site = new Site();
    siteCategories: string[] = [];
    isLoading = false;
    isFailed = false;
    isMobile = false;
    subscription: Subscription[] = [];

    protected readonly PropertyTabPaths = PropertyTabPaths;
    protected readonly NONE_VALUE = NONE_VALUE;

    constructor(
        private route: ActivatedRoute,
        private siteService: SiteService,
        private dialog: MatDialog,
        private store: Store<PropertiesState>,
        private deviceService: DeviceService
    ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            const siteId: number = parseInt( params['siteId'] );
            this.siteService.getSite( siteId ).subscribe(
                ( site: Site ) => {
                    this.site = site;
                    this.site.id = siteId;
                    this.site.categories.forEach( category => {
                        this.siteCategories.push( category.name );
                    } );
                    this.siteService.siteDetails.next( site );
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        } );
    }

    ngAfterViewInit() {
        this.subscription.push( this.deviceService.isMobile$.subscribe( isMobile => this.isMobile = isMobile ) );
    }

    ngOnDestroy() {
        this.subscription.forEach( subscription => subscription.unsubscribe() );
    }

    openUpdatePropertyDialog() {
        this.store.dispatch( resetUpsertError() );
        const config = {
            width: this.isMobile ? '100%' : '60%',
            height: this.isMobile ? '100%' : 'auto',
            maxWidth: this.isMobile ? '100%' : '60%',
            maxHeight: this.isMobile ? '100%' : 'auto',
            panelClass: this.isMobile ? 'mobile-dialog-container' : 'desktop-dialog-container',
            data: this.site
        };
        const dialogRef = this.dialog.open(SavePropertyDialogComponent, config);
        dialogRef.afterClosed().subscribe( result => {
            if ( result ) {
                this.site = result;
                this.siteCategories = [];
                this.site.categories.forEach( category => {
                    this.siteCategories.push( category.name );
                } );
            }
        } );
    }
}
