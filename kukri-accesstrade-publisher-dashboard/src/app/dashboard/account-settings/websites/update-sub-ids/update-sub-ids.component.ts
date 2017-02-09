import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { SubId, SubIdGroup } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';
import { websiteSubIdLimit } from '../../../../shared/constants';

@Component( {
    templateUrl: 'update-sub-ids.component.html'
})

export class UpdateSubIdsComponent {
    websiteId: number;
    subIdGroup: SubIdGroup = new SubIdGroup();
    trackingUrl: string;
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private router: Router, private websiteService: WebsiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.websiteId = parseInt( params['websiteId'] );
            this.websiteService.listSubIds( this.websiteId ).subscribe(
                ( subIdGroup: SubIdGroup ) => {
                    
                    for ( let i: number = 0; i < websiteSubIdLimit; i++ ) {
                        if (subIdGroup.subIds[i]) {
                            this.subIdGroup.subIds.push(subIdGroup.subIds[i]);
                        } else {
                            this.subIdGroup.subIds.push(new SubId());
                        }
                    }
                    
                    this.subIdGroup.baseTrackingUrl = subIdGroup.baseTrackingUrl;
                    this.generateTrackingUrl();
                    this.isLoading = false;
                },
                error => { 
                    this.isFailed = true; 
                    this.isLoading = false; 
                }
            );
        });
    }
    
    update() {
        this.isLoading = true;
        this.isFailed = false;

        let subIdGroup: SubIdGroup = new SubIdGroup();
        for ( let i: number = 0; i < websiteSubIdLimit; i++ ) {
            if (this.subIdGroup.subIds[i] && this.subIdGroup.subIds[i].name.length > 0) {
                subIdGroup.subIds.push(this.subIdGroup.subIds[i]);
            }
        }

        this.websiteService.updateSubIds( this.websiteId, subIdGroup).subscribe(
            ( isUpdated: boolean ) => {
                if (isUpdated) {
                    this.router.navigate(['/dashboard/account-settings/websites/sub-ids/show', this.websiteId]);
                } else {
                    this.isFailed = true; 
                    this.isLoading = false; 
                }
            },
            error => { 
                this.isFailed = true; 
                this.isLoading = false; 
            }
        );
    }
    
    generateTrackingUrl(): void {
        this.trackingUrl = this.websiteService.generateTrackingUrl(this.subIdGroup.subIds, this.subIdGroup.baseTrackingUrl);
    }
}