import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SubId, SubIdGroup } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'show-sub-id.component.html'
})

export class ShowSubIdComponent {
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
            this.websiteService.listSubId( this.websiteId ).subscribe(
                ( subIdGroup: SubIdGroup ) => {
                    this.subIdGroup = subIdGroup;
                    this.trackingUrl = this.subIdGroup.baseTrackingUrl;
                    
                    for (let i:number = 0; i < this.subIdGroup.subIds.length; i++) {
                        this.trackingUrl = this.trackingUrl + `&amp;${subIdGroup.subIds[i].name}=${subIdGroup.subIds[i].value}`;
                    }
                    
                    this.isLoading = false;
                },
                error => { this.isFailed = true; this.isLoading = false; }
            );
        });
    }
}