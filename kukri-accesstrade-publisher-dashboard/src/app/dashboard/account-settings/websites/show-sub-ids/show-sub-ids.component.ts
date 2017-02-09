import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SubId, SubIdGroup } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'show-sub-ids.component.html'
})

export class ShowSubIdsComponent {
    websiteId: number;
    subIdGroup: SubIdGroup = new SubIdGroup();
    trackingUrl: string;
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private websiteService: WebsiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.websiteId = parseInt( params['websiteId'] );
            this.websiteService.listSubIds( this.websiteId ).subscribe(
                ( subIdGroup: SubIdGroup ) => {
                    this.subIdGroup = subIdGroup;
                    this.trackingUrl = this.websiteService.generateTrackingUrl(this.subIdGroup.subIds, this.subIdGroup.baseTrackingUrl);
                    this.isLoading = false;
                },
                error => { this.isFailed = true; this.isLoading = false; }
            );
        });
    }
}