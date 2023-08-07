import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SubId, SubIdGroup } from '../../../../shared/models';
import { SiteService } from '../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';
import {PropertyTabPaths} from "../../../../shared";

@Component( {
    templateUrl: 'show-sub-ids.component.html'
})

export class ShowSubIdsComponent {
    siteId: number;
    subIdGroup: SubIdGroup = new SubIdGroup();
    trackingUrl: string;
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private siteService: SiteService, private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );
            this.siteService.listSubIds( this.siteId ).subscribe(
                ( subIdGroup: SubIdGroup ) => {
                    this.subIdGroup = subIdGroup;
                    this.trackingUrl = this.siteService.generateTrackingUrl(this.subIdGroup.subIds, this.subIdGroup.baseTrackingUrl);
                    this.isLoading = false;
                },
                error => { this.isFailed = true; this.isLoading = false; }
            );
        });
    }

    protected readonly PropertyTabPaths = PropertyTabPaths;
}