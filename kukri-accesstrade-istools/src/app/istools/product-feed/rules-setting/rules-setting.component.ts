import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { urlRegex } from '../../../shared/constants';
import { RulesSetting, Url } from '../../../shared/models';
import { CampaignService, CreativeService } from '../../../shared/services';

const urlLimitLength: number = 513;

@Component( {
    templateUrl: './rules-setting.component.html'
})

export class RulesSettingComponent implements OnInit {

    isLoading: boolean;
    campaignId: number;
    campaignName: string;
    rulesSetting: RulesSetting;
    url: Url;
    successMessage: string = '';
    successAlertSwitch: boolean = false;
    errorMessage: string = '';
    errorAlertSwitch: boolean = false;

    constructor(
            protected route: ActivatedRoute,
            private campaignService: CampaignService,
            private creativeService: CreativeService ) { }

    ngOnInit(): void {
        this.loadCampaignDetails();
        this.initRulesSetting();
        this.resetMessage();
    }

    loadCampaignDetails() {
        this.isLoading = true;
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter[ 'campaignId' ];
                this.campaignService.getCampaignName( this.campaignId ).subscribe(
                    ( campaignName: string ) => {
                        this.campaignName = campaignName;
                        this.isLoading = false;
                    },
                    ( error: Response ) => {
                        const errors: any = error;
                        this.setErrorMessage( `Error: ${errors.message}` );
                        this.isLoading = false;
                    }
                );
            }
        );
    }

    initRulesSetting() {
        this.isLoading = true;
        this.url = new Url( '', true );
        this.rulesSetting = new RulesSetting();
        this.rulesSetting.urls = [];
        this.creativeService.getProductFeedRulesSetting( this.campaignId )
            .subscribe( ( urls ) => {
                urls.forEach( url => {
                    this.rulesSetting.urls.push( new Url( url, true ) );
                });
                this.isLoading = false;
            },
            ( error: Response ) => {
                const errors: any = error;
                this.setErrorMessage( `Error: ${errors.message}` );
                this.isLoading = false;
            });
    }

    addUrl() {
        if ( !this.validateUrl( this.url.url ) ) {
            this.url.isValidUrl = false;
            return;
        }
        this.rulesSetting.urls.push( new Url( this.url.url, true ) );
        this.url = new Url( '', true );
    }

    deleteUrl( deleteUrl: string ) {
        this.rulesSetting.urls.forEach( ( url, index ) => {
            if ( url.url == deleteUrl ) {
                this.rulesSetting.urls.splice( index, 1 );
            }
        });
    }

    deleteAllUrls() {
        this.rulesSetting.urls = [];
    }

    validateUrl( url: string ): boolean {
        return url != null && url.length < urlLimitLength && new RegExp( urlRegex ).test( url );
    }

    updateUrls() {
        this.isLoading = true;
        let isValidAll: boolean = true;
        const urls: string[] = [];
        this.rulesSetting.urls.forEach( url => {
            if ( !this.validateUrl( url.url ) ) {
                url.isValidUrl = false;
                isValidAll = false;
            } else {
                url.isValidUrl = true;
                urls.push( url.url );
            }
        });
        if ( isValidAll ) {
            this.creativeService.upsertProductFeedRulesSetting( this.campaignId, urls )
                .subscribe(() => {
                    this.setSuccessMessage( 'Updated successfully' );
                    this.isLoading = false;
                },
                ( error: Response ) => {
                    const errors: any = error;
                    this.setErrorMessage( `Error: ${errors.message}` );
                    this.isLoading = false;
                });
        }
        this.isLoading = false;
    }

    setSuccessMessage( message: string ) {
        this.successMessage = message;
        this.successAlertSwitch = !this.successAlertSwitch;
    }

    setErrorMessage( message: string ) {
        this.errorMessage = message;
        this.errorAlertSwitch = !this.errorAlertSwitch;
    }

    resetMessage() {
        this.successMessage = '';
        this.errorMessage = '';
        this.successAlertSwitch = false;
        this.errorAlertSwitch = false;
    }
}
