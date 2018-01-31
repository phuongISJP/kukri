import { Component } from '@angular/core';
import { CreativeService, SiteService } from '../../../../../shared/services';
import {
    AcceptedUrls,
    CustomCreative,
    SubId,
    SubIdGroup
} from '../../../../../shared/models';
import {
    defaultAcceptedLandingUrlsPattern,
    siteSubIdLimit
} from '../../../../../shared/constants';

@Component( {
    templateUrl: 'list-custom-creatives.component.html'
})

export class ListCustomCreativesComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
    alertSwitch: boolean = true;
    isCopyFailed: boolean = false;
    isModalVisible: boolean = false;
    hasInvalidSubId = false;
    campaignId: number;
    siteId: number;
    newCustomCreative: CustomCreative = new CustomCreative();
    isSelectedCustomCreativeAvailable: boolean = true; 
    selectedCustomCreative: CustomCreative = new CustomCreative();
    copiedLink: string;
    customCreatives: CustomCreative[] = [];
    subIds: SubId[] = [];
    acceptedUrls: AcceptedUrls;
    acceptedLandingUrlsPattern: string;
    acceptedImageUrlsPattern: string;

    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.alertSwitch = !this.alertSwitch;

        this.creativeService.listCustomCreatives( this.siteId, this.campaignId )
            .flatMap(( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
                return this.creativeService.getCustomCreativeAcceptedUrls( this.siteId, this.campaignId );
            }).flatMap(( acceptedUrls: AcceptedUrls ) => {

                this.acceptedUrls = acceptedUrls;
                
                let acceptedLandingUrlsPatterns: string[] = [];
                let acceptedImageUrlsPatterns: string[] = [];
                for ( let i: number = 0; i < this.acceptedUrls.landingUrls.length; i++ ) {
                    acceptedLandingUrlsPatterns.push(this.acceptedUrls.landingUrls[i].validationValue);
                }

                for ( let i: number = 0; i < this.acceptedUrls.imageUrls.length; i++ ) {
                    acceptedImageUrlsPatterns.push(this.acceptedUrls.imageUrls[i].validationValue);
                }

                this.acceptedLandingUrlsPattern = acceptedLandingUrlsPatterns.join('|');
                this.acceptedImageUrlsPattern = acceptedImageUrlsPatterns.join('|');
                if(!this.acceptedLandingUrlsPattern.trim()){
                    this.acceptedLandingUrlsPattern = defaultAcceptedLandingUrlsPattern;
                }
                if(!this.acceptedImageUrlsPattern.trim()){
                    this.acceptedImageUrlsPattern = defaultAcceptedLandingUrlsPattern;
                }

                return this.siteService.listSubIds( this.siteId );
            })
            .subscribe(( subIdGroup: SubIdGroup ) => {
                for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
                    if ( subIdGroup.subIds[i] ) {
                        this.subIds.push( subIdGroup.subIds[i] );
                    } else {
                        this.subIds.push( new SubId() );
                    }
                }

                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }
    
    ngDoCheck(){
        this.validateSubIds();
    }

    showModal( customCreative: CustomCreative ) {
        this.selectedCustomCreative = customCreative;
        this.isSelectedCustomCreativeAvailable = true;
        this.isModalVisible = true;
    }

    closeModal() {
        this.isModalVisible = false;
        this.isCopyFailed = false;
        this.isCopied = false;
    }

    onCopy( isCopied: boolean, copiedLink: string ) {
        this.isCopyFailed = false;
        this.isCopied = false;
        this.alertSwitch = !this.alertSwitch;

        if ( isCopied ) {
            this.copiedLink = copiedLink;
            this.isCopied = true;
        } else {
            this.isCopyFailed = true;
        }
    }

    generate() {
        this.isLoading = true;
        this.isSelectedCustomCreativeAvailable = true;
        this.isModalVisible = false;
        this.isFailed = false;
        this.newCustomCreative.subIds = [];
        this.alertSwitch = !this.alertSwitch;
        
        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if ( this.subIds[i] && this.subIds[i].name && this.subIds[i].value ) {
                this.newCustomCreative.subIds.push( this.subIds[i] );
            }
        }

        this.creativeService.generateCustomCreative( this.siteId, this.campaignId, this.newCustomCreative )
            .flatMap(( response: { isStatusOk: boolean, data: CustomCreative } ) => {
                this.selectedCustomCreative = response.data;
                this.isSelectedCustomCreativeAvailable = response.isStatusOk;
                this.isModalVisible = true;
                return this.creativeService.listCustomCreatives( this.siteId, this.campaignId );
            }).subscribe(( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    validateSubIds(): void {
        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if (!this.subIds[i]) {
                continue;
            }
            
            if ( !this.subIds[i].name && this.subIds[i].value
                || this.subIds[i].name && !this.subIds[i].value ) {
                this.hasInvalidSubId = true;
                return;
            }
        }

        this.hasInvalidSubId = false;
    }
}