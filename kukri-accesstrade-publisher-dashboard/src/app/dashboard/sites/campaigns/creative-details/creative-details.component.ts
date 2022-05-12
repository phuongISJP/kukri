import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Banner, BannerGroup, CreativeLinks } from '../../../../shared/models';
import { creativeType } from '../../../../shared/constants';

@Component({
  selector: 'app-campaigns-details',
  templateUrl: './creative-details.component.html',
  styleUrls: ['./creative-details.component.css']
})
export class CreativeDetailsComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;
    isImageCreative: boolean = false;
    campaignId: number;
    campaignStatus: string = '';
    creativeGroup: BannerGroup;
    creative: Banner;
    creativeLinks: CreativeLinks;
    creativeType: number;

    constructor( protected route: ActivatedRoute ) { }

    ngOnInit() {
        this.route.params.subscribe( parameters => {
            this.campaignId = parameters['campaignId'];
            this.campaignStatus = parameters['campaignStatus'];
            this.creativeType = parameters['creativeType'];
            if ( this.campaignId && this.campaignStatus && this.creativeType ) {
                if ( this.creativeType == creativeType.image ) {
                      this.isImageCreative = true;
                      this.creativeGroup = window.history.state;
                      this.creative = this.creativeGroup.creatives[0];
                      this.createCreativeLinks( this.creative );
                      this.creativeLinks.title = this.creative.name;
                      this.creativeLinks.imageLink = this.creative.imageLink;
                      this.isLoading = false;
                } else if ( this.creativeType == creativeType.quickLink ) {
                    const quickLink = window.history.state;
                    this.createCreativeLinks( quickLink );
                    this.creativeLinks.title = 'Quick Link';
                } else if ( this.creativeType == creativeType.text ) {
                    const textCreative = window.history.state;
                    this.createCreativeLinks( textCreative );
                    this.creativeLinks.title = textCreative.text;
                    this.creativeLinks.textLink = textCreative.textLink;
                }
            } else {
                this.isFailed = true;
                this.isLoading = false;
            }
        } );
    }

    createCreativeLinks( creative ) {
        this.creativeLinks = new CreativeLinks();
        this.creativeLinks.affiliateLink = creative.affiliateLink;
        this.creativeLinks.isGoogleAdsUrlsVisible = creative.isGoogleAdsUrlsVisible;
        this.creativeLinks.trackingTemplate = creative.trackingTemplate;
        this.creativeLinks.finalUrl = creative.finalUrl;
        this.creativeLinks.landingUrl = creative.landingUrl;
    }

    changeCreative( index: number ) {
        this.creative = this.creativeGroup.creatives[index];
        this.createCreativeLinks( this.creative );
    }
}
