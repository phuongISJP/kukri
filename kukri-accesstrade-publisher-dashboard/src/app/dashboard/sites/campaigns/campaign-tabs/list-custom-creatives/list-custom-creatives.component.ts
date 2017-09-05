import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CreativeService, SiteService } from '../../../../../shared/services';
import { CustomCreative, SubId, SubIdGroup, AcceptedUrls } from '../../../../../shared/models';
import { siteSubIdLimit, defaultAcceptedLandingUrlsPattern } from '../../../../../shared/constants';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'list-custom-creatives.component.html'
})

export class ListCustomCreativesComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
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

    constructor( private creativeService: CreativeService, private siteService: SiteService, private route: ActivatedRoute, private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();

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