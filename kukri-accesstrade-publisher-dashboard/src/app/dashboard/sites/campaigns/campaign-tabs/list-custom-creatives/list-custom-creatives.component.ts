import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CreativeService, SiteService } from '../../../../../shared/services';
import { CustomCreative, SubId, SubIdGroup, AcceptedUrls } from '../../../../../shared/models';
import { siteSubIdLimit } from '../../../../../shared/constants';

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
    selectedCustomCreative: CustomCreative = new CustomCreative();
    copiedLink: string;
    customCreatives: CustomCreative[] = [];
    subIds: SubId[] = [];
    acceptedUrls: AcceptedUrls;

    constructor( private creativeService: CreativeService, private siteService: SiteService, private route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();

        this.creativeService.listCustomCreatives( this.siteId, this.campaignId )
            .flatMap(( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
                return this.creativeService.getCustomCreativeAcceptedUrls( this.siteId, this.campaignId );
            }).flatMap(( acceptedUrls: AcceptedUrls ) => {
                this.acceptedUrls = acceptedUrls;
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

    showModal( customCreative: CustomCreative ) {
        this.selectedCustomCreative = customCreative;
        this.isModalVisible = true;
    }

    closeModal() {
        this.isModalVisible = false;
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
        this.isModalVisible = false;
        this.isFailed = false;

        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if ( this.subIds[i] && this.subIds[i].name && this.subIds[i].value ) {
                this.newCustomCreative.subIds.push( this.subIds[i] );
            }
        }

        this.creativeService.generateCustomCreative( this.siteId, this.campaignId, this.newCustomCreative ).subscribe(
            ( generatedCustomCreative: CustomCreative ) => {
                this.selectedCustomCreative = generatedCustomCreative;
                this.isModalVisible = true;
                this.ngOnInit();
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    validateSubIds(): void {
        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if ( !this.subIds[i].name && this.subIds[i].value
                || this.subIds[i].name && !this.subIds[i].value ) {
                this.hasInvalidSubId = true;

                return;
            }
        }

        this.hasInvalidSubId = false;
    }
}