import { ActivatedRoute, Router } from "@angular/router";
import { OnInit } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { CampaignService, PermissionService } from "../../../shared/services/";
import { newLineHtml, Permissions, statesBoolean, statusBooleanValues } from "../../../shared/constants/";
import { BrandBiddingSettingsDetails } from "../../../shared/models/";

export class BaseComponent implements OnInit {
    prefixErrorMessage: string = 'Failed to show the brand bidding settings. Please try again.';
    campaignId: number;
    campaignName: string;
    isPermissibleToEdit: boolean = true;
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
                    this.loadCampaignDetails();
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
        this.campaignService.getBrandBiddingSettingDetail( this.campaignId )
            .subscribe(( response: BrandBiddingSettingsDetails ) => {
                this.brandBiddingSettingsDetails = response;
                this.isLoading = false;
            },
            ( error: HttpErrorResponse ) => {
                this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                this.isLoading = false;
            });
    }

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route } );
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
        this.moveToDetailPage();
    }

    addKeyword() {
        if ( this.inputKeyword && this.brandBiddingSettingsDetails.keywords.indexOf( this.inputKeyword.trim() ) < 0 && this.inputKeyword.trim().length != 0 ) {
            this.brandBiddingSettingsDetails.keywords.push( this.inputKeyword );
        }
        this.inputKeyword = '';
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

    setErrorLogMessage( message: string ): void {
        alert('set error message');
        this.alertSwitch = !this.alertSwitch;
        this.errorMessage = message;
        alert(this.errorMessage);
        this.successMessage = '';
    }
}