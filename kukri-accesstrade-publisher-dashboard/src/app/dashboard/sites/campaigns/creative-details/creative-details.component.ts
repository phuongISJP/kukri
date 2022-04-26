import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Banner, BannerGroup } from '../../../../shared/models';

@Component({
  selector: 'app-campaigns-details',
  templateUrl: './creative-details.component.html',
  styleUrls: ['./creative-details.component.css']
})
export class CreativeDetailsComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;

    campaignId: number;
    campaignStatus: string = '';
    creativeGroup: BannerGroup;
    creative: Banner;

    constructor( protected route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( parameters => {
            this.campaignId = parameters['campaignId'];
            this.campaignStatus = parameters['campaignStatus'];
            if ( this.campaignId && this.campaignStatus ) {
                this.creativeGroup = window.history.state;
                this.creative = this.creativeGroup.creatives[0];
                this.isLoading = false;
            } else {
                this.isFailed = true;
                this.isLoading = false;
            }
        } );
    }

    changeCreative( index: number ) {
        this.creative = this.creativeGroup.creatives[index];
    }
}
