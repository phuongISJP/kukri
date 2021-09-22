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
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../shared/services/";

export class SettingBaseComponent {
    campaignId: number;
    campaignName: string;
    errorMessage: string = '';
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    isNew: boolean = false;
    isCampaignPermissibleToEdit = false;
    settingDetails: SettingsDetails = new SettingsDetails('', statusValues.disable, '', '');
    states = states;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router, protected productFeedSynchronizationService: ProductFeedSynchronizationService ) {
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

    loadSettings( campaignId: number ) {
        this.campaignService.getInfluencersIntegrationSetting( campaignId ).subscribe(
            ( settingsDetails: SettingsDetails ) => {
                this.campaignName = settingsDetails.campaignName;
                this.settingDetails = settingsDetails;
                if ( this.settingDetails.brandName == undefined) {
                    this.settingDetails.brandName = '';
                }
                if ( this.settingDetails.callToActionButtonName == undefined) {
                    this.settingDetails.callToActionButtonName = '';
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
                Number.parseInt( this.settingDetails.state ),
                this.settingDetails.callToActionButtonName ).subscribe(
                    () => {
                        this.isLoading = false;
                        this.moveToDetailPage();
                        this.synchronizeProductFeed();
                },
                error => {
                    this.handleError( error );
                });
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

    synchronizeProductFeed() {
        this.productFeedSynchronizationService.synchronizeProductFeed( this.campaignId ).subscribe(
            () => {
            },
            error => {
                this.handleError( error );
            });
    }
}