import { ActivatedRoute, Router } from "@angular/router";
import { HttpErrorResponse } from "@angular/common/http";
import { OnInit } from "@angular/core";
import { CampaignService, PermissionService } from "../../../shared/services/";
import { newLineHtml, Permissions, statesBoolean, statusBooleanValues } from "../../../shared/constants/";
import { BrandBiddingSettingsDetails } from "../../../shared/models/";

export class BaseComponent implements OnInit {

    prefixErrorMessage: string = 'Failed to show the brand bidding settings. Please try again.';
    submitErrorMessage: string = 'Failed to submit the brand bidding settings. Please try again.';
    campaignId: number;
    campaignName: string;
    isPermissibleToEdit: boolean = true;
    isDetailPage: boolean = false;
    isNew: boolean = false;
    errorMessage: string = '';
    successMessage: string = '';
    alertSwitch: boolean = false;
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    buttonName: string = '';
    brandBiddingSettingsDetails: BrandBiddingSettingsDetails = null;
    statesBoolean = statesBoolean;
    statusBooleanValues = statusBooleanValues;
    inputKeyword: string = '';

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
    }

    ngOnInit() {
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
                hasPermission => {
                    this.isPermissibleToEdit = hasPermission;
                    if ( this.isPermissibleToEdit || this.isDetailPage ) {
                        this.loadCampaignDetails();
                    } else {
                        this.moveToDetailPage();
                    }
                },
                ( error: HttpErrorResponse ) => {
                    this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                }
            );
    }

    loadCampaignDetails() {
        this.isLoading = true;
        this.route.params.subscribe(
            parameter => {
                this.resetAll();
                this.campaignId = parameter['campaignId'];

                this.campaignService.getCampaignName( this.campaignId )
                    .subscribe( ( campaignName: string ) => {
                            this.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails(0, [], statusBooleanValues.disable );
                            this.campaignName = campaignName;
                            if ( !this.isNew ) {
                                this.setKeywordDetails();
                            }
                            this.isLoading = false;
                        },
                        ( error: HttpErrorResponse ) => {
                            this.handleError( `Campaign Name not found ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                            this.isLoading = false;
                        } )
            }
        )
    }

    setKeywordDetails() {
        this.campaignService.getBrandBiddingDetectionSettingDetail( this.campaignId )
            .subscribe(( response: BrandBiddingSettingsDetails ) => {
                this.brandBiddingSettingsDetails = response;
                this.isLoading = false;
            },
            ( error: HttpErrorResponse ) => {
                if ( this.isPermissibleToEdit !== true ) {
                    this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                }
                this.isLoading = false;
            });
    }

    moveToDetailPage() {
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter['campaignId'];
                this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route } );
            }
        )
    }

    handleError( errorMessage: string = "" ): void {
        this.errorMessage = errorMessage;
        this.isLoading = false;
    }

    remove( indexTobeRemoved: number ) {
        this.brandBiddingSettingsDetails.keywords
            .splice( indexTobeRemoved, 1 );
    }

    submitBrandBiddingKeywords() {
        this.isLoading = true;
        this.campaignService.upsertBrandBiddingDetectionSettingDetail(
            this.campaignId,
            this.brandBiddingSettingsDetails.keywords,
            Boolean( JSON.parse( this.brandBiddingSettingsDetails.detectionStatus ) ) )
            .subscribe(() => {
                this.isLoading = false;
                this.moveToDetailPage();
            },
            ( error: HttpErrorResponse ) => {
                this.handleError( `${this.submitErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
            }
            );
    }

    addKeyword() {
        this.inputKeyword = this.inputKeyword.trim();
        this.inputKeyword.split('\n').forEach(keywordsByNewLine => {
            keywordsByNewLine.trim().split(',').forEach(keywordsByComma => {
                const inputKeyword = keywordsByComma.trim();
                if ( inputKeyword && this.brandBiddingSettingsDetails.keywords.indexOf( inputKeyword ) < 0 && inputKeyword.length > 0 ) {
                    this.brandBiddingSettingsDetails.keywords.push( inputKeyword );
                }
            });
        });
        this.inputKeyword = '';
    }

    isEnableAddButton() {
        return this.inputKeyword.trim().length != 0;
    }

    removeKeywords() {
        this.brandBiddingSettingsDetails.keywords = [];
    }

    isValid() {
        return this.brandBiddingSettingsDetails.detectionStatus == statusBooleanValues.disable
            || (this.brandBiddingSettingsDetails.detectionStatus == statusBooleanValues.enable
                && this.brandBiddingSettingsDetails.keywords.length > 0);
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = "";
    }
}