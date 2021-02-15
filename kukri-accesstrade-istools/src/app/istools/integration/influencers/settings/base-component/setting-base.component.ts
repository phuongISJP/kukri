import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import { Permissions } from "../../../../../shared/constants";
import { SettingsDetails } from "../../../../../shared/models/";
import { CampaignService, PermissionService } from "../../../../../shared/services/";

export class SettingBaseComponent {
    campaignId: number;
    campaignName: string;
    errorMessage: string = '';
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    isNew: boolean = false;
    isCampaignPermissibleToEdit = false;
    settingDetails: SettingsDetails;
    states = [
                {"name": "Enable", "value": "1"},
                {"name": "Disable", "value": "0"}
             ];
    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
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
        this.settingDetails = new SettingsDetails('1', 'Shopee');

        this.campaignService.getInfluencersIntegrationSetting( this.campaignId ).subscribe(
            ( settingsDetails: SettingsDetails ) => {
                this.settingDetails = settingsDetails;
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
                    this.handleError(error);
                }
            );
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = "";
    }

    handleError( error: Response, errorMessage: string = "" ): void {
        this.errorMessage = `${errorMessage} Please try again. <br><br>${error.text()}`;
        this.isLoading = false;
    }
}