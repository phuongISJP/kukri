import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

import { DeviceService, optionalSubIds, PropertyTabPaths, SiteService, SubId, SubIdGroup } from '../../../../shared';
import { UpdateSubIdsDialogComponent } from '../update-sub-ids-dialog/update-sub-ids-dialog.component';
import { MatDialog } from "@angular/material/dialog";

@Component( {
    selector: 'app-show-sub-ids',
    templateUrl: 'show-sub-ids.component.html',
    styleUrls: ['show-sub-ids.component.scss'],
} )

export class ShowSubIdsComponent implements OnInit, AfterViewInit, OnDestroy {
    siteId: number;
    subIdGroup: SubIdGroup = new SubIdGroup();
    isLoading: boolean = false;
    isFailed: boolean = false;
    trackingUrl: string;
    optionalSubIdsList: SubId[] = optionalSubIds;
    customSubIdsList: SubId[] = [];
    reviewSubIdsList: SubId[] = [];

    isMobile = false;
    private isMobileSubscription: Subscription;

    constructor(
      private readonly siteService: SiteService,
      private readonly route: ActivatedRoute,
      private readonly dialog: MatDialog,
      private readonly deviceService: DeviceService,
    ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );
            this.siteService.listSubIds( this.siteId ).subscribe(
                ( subIdGroup: SubIdGroup ) => {
                    this.subIdGroup = subIdGroup;
                    this.prepareSubIds(this.subIdGroup.subIds);
                    this.trackingUrl = this.siteService.generateTrackingUrl(this.reviewSubIdsList, this.subIdGroup.baseTrackingUrl);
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
        this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => {
            this.isMobile = isMobile;
        });
    }

    ngOnDestroy() {
        if (this.isMobileSubscription) {
            this.isMobileSubscription.unsubscribe();
        }
    }

    prepareSubIds(subIds: SubId[]): void {
        if (subIds.length > 0) {
            this.optionalSubIdsList.forEach((optionalSubId: any) => {
                const subId = subIds.find((subId: SubId) => subId.name === optionalSubId.name);
                optionalSubId.value = subId ? !!subId.value : false;
            });
            this.customSubIdsList = subIds.filter( ( subId: SubId ) => {
                return !optionalSubIds.find( ( optionalSubId: SubId ) => optionalSubId.name === subId.name );
            });
        } else {
            this.optionalSubIdsList.forEach((optionalSubId: any) => {
                optionalSubId.value = false;
            });
            this.customSubIdsList = [];
        }
        this.prepareTrackingParams( this.optionalSubIdsList, this.customSubIdsList );
    }

    prepareTrackingParams( otpSubIds: SubId[] = [], customSubIds: SubId[] = [] ) {
        const optional = otpSubIds.filter( ( subId: SubId ) => subId.value );
        const otpSubIdsValue = optional.length > 0 ? optional.map( ( subId: SubId ) => {
            return new SubId( subId.label, '{' + subId.name + '}', subId.name );
        } ) : [];
        this.reviewSubIdsList = [...otpSubIdsValue, ...customSubIds];
    }

    onOpenUpdateSubIdsDialog() {
        const dialogConfig = {
            data: {
                siteId: this.siteId,
                subIdGroup: this.subIdGroup,
                customSubIdsList: this.customSubIdsList || [],
            },
            width: '80%',
            maxHeight: '80%',
            autoFocus: false,
            ...(this.isMobile && {
                width: '100%',
                height: '100%',
                maxWidth: '100%',
                maxHeight: '100%',
                borderRadius: 0,
            })
        };
        this.dialog.open(UpdateSubIdsDialogComponent, dialogConfig).beforeClosed().subscribe(value =>  {
            if (value) {
                this.subIdGroup.subIds = value.subIdGroup.subIds;
                this.prepareSubIds(value.subIdGroup.subIds);
                this.trackingUrl = this.siteService.generateTrackingUrl(this.reviewSubIdsList, this.subIdGroup.baseTrackingUrl);
            }
        });
    }

    protected readonly PropertyTabPaths = PropertyTabPaths;
}
