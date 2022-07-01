import { Component, Input , Output, EventEmitter} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Banner, BannerGroup, CreativeLinks, ShowCreative } from '../../../../../shared/models';
import { creativeType } from '../../../../../shared/constants';

@Component({
  selector: 'app-creative-details',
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
    isQuickLink: boolean = false;
    selectedCreativeIndex: number = 0;

    @Input() showCreative: ShowCreative;
    @Output() hideCreativeDetails = new EventEmitter();

    constructor( protected route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;
        if ( this.showCreative ) {
            this.campaignId = this.showCreative.campaignId;
            this.campaignStatus = this.showCreative.campaignStatus;
            if ( this.showCreative.creativeType == creativeType.image ) {
                  this.isImageCreative = true;
                  this.creativeGroup = this.showCreative.creative;
                  this.creative = this.creativeGroup.creatives[this.selectedCreativeIndex];
                  this.createCreativeLinks( this.creative );
                  this.creativeLinks.title = this.creativeGroup.name;
                  this.creativeLinks.imageLink = this.creative.imageLink;
                  this.creativeLinks.imageUrl = this.creative.imageUrl;
                  this.isLoading = false;
            } else if ( this.showCreative.creativeType == creativeType.quickLink ) {
                this.isQuickLink = true;
                const quickLink = this.showCreative.creative;
                this.createCreativeLinks( quickLink );
                this.creativeLinks.title = 'Quick Link';
            } else if ( this.showCreative.creativeType == creativeType.text ) {
                const textCreative = this.showCreative.creative;
                this.createCreativeLinks( textCreative );
                this.creativeLinks.title = textCreative.text;
                this.creativeLinks.textLink = textCreative.textLink;
            }
            this.creativeLinks.creativeType = this.showCreative.creativeType;
            this.isLoading = false;
        } else {
            this.isFailed = true;
            this.isLoading = false;
        }
    }

    createCreativeLinks( creative : Banner ) {
        this.creativeLinks = new CreativeLinks();
        this.creativeLinks.affiliateLink = creative.affiliateLink;
        this.creativeLinks.isGoogleAdsUrlsVisible = creative.isGoogleAdsUrlsVisible;
        this.creativeLinks.trackingTemplate = creative.trackingTemplate;
        this.creativeLinks.finalUrl = creative.finalUrl;
        this.creativeLinks.landingUrl = creative.landingUrl;
    }

    changeCreative( index: number ) {
        this.selectedCreativeIndex = index;
        this.ngOnInit();
    }

    hideDetails( selectedTabIndex: number ) {
        this.hideCreativeDetails.emit( selectedTabIndex );
    }
}
