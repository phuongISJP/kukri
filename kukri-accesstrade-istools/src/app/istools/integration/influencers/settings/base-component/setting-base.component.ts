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
                {"name": "Disable", "value": "0"},
                {"name": "Enable", "value": "1"}
             ];
    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                this.isCampaignPermissibleToEdit = hasPermission;
            }
        );
    }

    loadCampaignDetails() {
        this.route.params.subscribe(
            parameter => {
                this.resetAll();
                this.campaignId = parameter.campaignId;

                this.campaignService.getCampaignName( this.campaignId )
                    .subscribe( ( campaignName: string ) => {
                            this.campaignName = campaignName;
                        },
                        error => {
                            this.handleError( error );
                        } )
            }
        )
    }

    loadSettings() {
        this.settingDetails = new SettingsDetails('1', 'Shopee');
    }

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route });
    }

    submit() {
        this.moveToDetailPage();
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