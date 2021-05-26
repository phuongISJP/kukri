import { ActivatedRoute, Router } from "@angular/router";
import { OnInit } from "@angular/core";
import { CampaignService, PermissionService } from "../../../shared/services/";
import { Permissions, statesBoolean, statusBooleanValues } from "../../../shared/constants/";
import { BrandBiddingSettingsDetails } from "../../../shared/models/";

export class BaseComponent implements OnInit {
    campaignId: number;
    campaignName: string;
    isPermissibleToEdit: boolean = true;
    isNew: boolean = false;
    errorMessage: string = '';
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    buttonName: string = '';
    brandBiddingSettingsDetails: BrandBiddingSettingsDetails = null;
    statesBoolean = statesBoolean;
    statusBooleanValues = statusBooleanValues;
    inputKeyword: string = '';

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                this.isPermissibleToEdit = hasPermission;
            }
        );
    }

    ngOnInit() {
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
                        },
                        error => {
                            this.handleError( error );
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
            error => {
                this.handleError( error );
                this.isLoading = false;
            });
    }

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route } );
    }

    handleError( error: Response, errorMessage: string = "" ): void {
        this.errorMessage = `${errorMessage} Please try again. <br><br>${error.text()}`;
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
            this.brandBiddingSettingsDetails.detectionStatus )
            .subscribe(() => {
                this.isLoading = false;
                this.moveToDetailPage();
            },
            error => {
                this.handleError( error );
            }
            );
    }

    addKeyword() {
        if ( this.inputKeyword && this.brandBiddingSettingsDetails.keywords.indexOf( this.inputKeyword.trim() ) < 0 && this.inputKeyword.trim().length != 0 ) {
            this.brandBiddingSettingsDetails.keywords.push( this.inputKeyword );
        }
        this.inputKeyword = '';
    }

    isEnableAddButton() {
        if ( this.inputKeyword.trim().length != 0 ) {
            return true;
        }
        return false;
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