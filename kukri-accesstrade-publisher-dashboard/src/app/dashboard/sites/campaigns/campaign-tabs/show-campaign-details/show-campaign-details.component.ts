import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component( {
    templateUrl: 'show-campaign-details.component.html'
})

export class ShowCampaignDetailsComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    campaignId: number;

    constructor( private router: Router, private route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;
        
        this.route.params.subscribe( params => {
            this.campaignId = parseInt( params['campaignId'] );
        });

        this.isLoading = false;
    }
}