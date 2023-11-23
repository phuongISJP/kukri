import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { optionalSubIds, SubId, SubIdGroup } from '../../../../shared';
import { SiteService } from '../../../../shared';
import {PropertyTabPaths} from "../../../../shared";

@Component( {
    templateUrl: 'show-sub-ids.component.html'
} )

export class ShowSubIdsComponent {
    siteId: number;
    subIdGroup: SubIdGroup = new SubIdGroup();
    isLoading: boolean = false;
    isFailed: boolean = false;
    trackingUrl: string;
    optionalSubIdsList: SubId[] = optionalSubIds;
    customSubIdsList: SubId[] = [];
    reviewSubIdsList: SubId[] = [];

    constructor( private siteService: SiteService, private route: ActivatedRoute ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );
            this.siteService.listSubIds( this.siteId ).subscribe(
                ( subIdGroup: SubIdGroup ) => {
                    this.subIdGroup = subIdGroup;
                    if (this.subIdGroup.subIds.length > 0) {
                        this.optionalSubIdsList.forEach((optionalSubId: any) => {
                            const subId = this.subIdGroup.subIds.find((subId: SubId) => subId.name === optionalSubId.name);
                            optionalSubId.value = subId ? !!subId.value : false;
                        });
                        this.customSubIdsList = this.subIdGroup.subIds.filter( ( subId: SubId ) => {
                            return !optionalSubIds.find( ( optionalSubId: SubId ) => optionalSubId.name === subId.name );
                        });
                        this.prepareTrackingParams( this.optionalSubIdsList, this.customSubIdsList );
                    }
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

    prepareTrackingParams( otpSubIds: SubId[] = [], customSubIds: SubId[] = [] ) {
        const optional = otpSubIds.filter( ( subId: SubId ) => subId.value );
        const otpSubIdsValue = optional.length > 0 ? optional.map( ( subId: SubId ) => {
            return new SubId( subId.label, '{' + subId.name + '}', subId.name );
        } ) : [];
        this.reviewSubIdsList = [...otpSubIdsValue, ...customSubIds];
    }

    protected readonly PropertyTabPaths = PropertyTabPaths;
}
