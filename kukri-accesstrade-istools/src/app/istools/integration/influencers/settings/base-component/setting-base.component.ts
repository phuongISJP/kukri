import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import { 
    noProductfeedCreativeIdErrorMessage,
    Permissions,
    states,
    statusValues
} from "../../../../../shared/constants";
import { SettingsDetails } from "../../../../../shared/models/";
import {
    CampaignService,
    CreativeService,
    PermissionService
} from "../../../../../shared/services/";

export class SettingBaseComponent {
    campaignId: number;
    campaignName: string;
    productfeedCreativeId: number = 0;
    errorMessage: string = '';
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    isNew: boolean = false;
    isCampaignPermissibleToEdit = false;
    settingDetails: SettingsDetails = new SettingsDetails(statusValues.disable, '');
    states = states;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected creativeService : CreativeService, protected permissionService: PermissionService, protected router: Router ) {
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                this.isCampaignPermissibleToEdit = hasPermission;
            }
        );
    }

    loadCampaignParameter() {
        this.route.params.subscribe(
            parameter => {
                this.resetAll();
                this.campaignId = parameter.campaignId;
            }
        );
    }

    loadCampaignDetails( campaignId: number ) {
        this.campaignService.getCampaignName( campaignId ).subscribe(
            ( campaignName: string ) => {
                this.campaignName = campaignName;
            },
            error => {
                this.handleError( error );
            });
    }

    loadSettings( campaignId: number ) {
        this.campaignService.getInfluencersIntegrationSetting( campaignId ).subscribe(
            ( settingsDetails: SettingsDetails ) => {
                this.settingDetails = settingsDetails;
                if ( this.settingDetails.brandName == undefined ) {
                    this.settingDetails.brandName = '';
                }
            },
            error => {
                this.handleError( error );
            });
    }

    loadCampaignProductFeedCrativeId( campaignId: number ) {
        this.creativeService.getEnabledProductFeedCreativeId( campaignId ).subscribe(
            ( creativeId: number ) => {
                this.productfeedCreativeId = creativeId;
                if ( creativeId === 0 ) {
                    this.handleError( null, noProductfeedCreativeIdErrorMessage );
                }
            },
            error => {
                this.handleError( error );
            });
    }

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route });
    }

    updateSetting() {
        this.isLoading = true;
        this.campaignService.updateInfluencersIntegrationSetting(
                this.campaignId,
                this.settingDetails.brandName,
                Number.parseInt( this.settingDetails.state ) ).subscribe(
                    () => {
                        this.isLoading = false;
                        this.moveToDetailPage();
                },
                error => {
                    this.handleError( error );
                }
            );
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = '';
    }

    handleError( error: Response, errorMessage: string = "" ): void {
        let errorDetail : string = '';
        if ( error != null) {
            const errors : any = error;
            errorDetail = ' <br><br>' + errors.message;
        }
        this.errorMessage = `${errorMessage} Please try again.${errorDetail}`;
        this.isLoading = false;
    }
}