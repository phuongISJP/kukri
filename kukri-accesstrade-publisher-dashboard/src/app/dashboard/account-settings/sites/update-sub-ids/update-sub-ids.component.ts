import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { SubId, SubIdGroup } from '../../../../shared/models';
import { SiteService } from '../../../../shared/services';
import { siteSubIdLimit } from '../../../../shared/constants';
import { TranslateService } from '@ngx-translate/core';

@Component( {
    templateUrl: 'update-sub-ids.component.html'
})

export class UpdateSubIdsComponent {
    siteId: number;
    subIdGroup: SubIdGroup = new SubIdGroup();
    trackingUrl: string;
    isLoading: boolean = false;
    isFailed: boolean = false;
    hasInvalidSubId: boolean = false;

    constructor( private route: ActivatedRoute, private router: Router, private siteService: SiteService, private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );
            this.siteService.listSubIds( this.siteId ).subscribe(
                ( subIdGroup: SubIdGroup ) => {
                    
                    for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
                        if (subIdGroup.subIds[i]) {
                            this.subIdGroup.subIds.push(subIdGroup.subIds[i]);
                        } else {
                            this.subIdGroup.subIds.push(new SubId());
                        }
                    }
                    
                    this.subIdGroup.baseTrackingUrl = subIdGroup.baseTrackingUrl;
                    this.generateTrackingUrl();
                    this.validateSubIds();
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
        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if (this.subIdGroup.subIds[i] && this.subIdGroup.subIds[i].name && this.subIdGroup.subIds[i].value) {
                subIdGroup.subIds.push(this.subIdGroup.subIds[i]);
            }
        }

        this.siteService.updateSubIds( this.siteId, subIdGroup).subscribe(
            ( isUpdated: boolean ) => {
                if (isUpdated) {
                    this.router.navigate(['/dashboard/account-settings/sites/sub-ids/show', this.siteId]);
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

    ngDoCheck(){
        this.onSubIdChanged();
    }

    onSubIdChanged() :void {
        this.validateSubIds();
        this.generateTrackingUrl();
    }
    
    validateSubIds(): void {
        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if (this.subIdGroup.subIds[i] && (!this.subIdGroup.subIds[i].name && this.subIdGroup.subIds[i].value
                || this.subIdGroup.subIds[i].name && !this.subIdGroup.subIds[i].value)) {
                this.hasInvalidSubId = true;

                return;
            }
        }
        
        this.hasInvalidSubId = false;
    }
    
    generateTrackingUrl(): void {
        this.trackingUrl = this.siteService.generateTrackingUrl(this.subIdGroup.subIds, this.subIdGroup.baseTrackingUrl);
    }
}