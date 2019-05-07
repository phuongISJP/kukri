import { FieldMappingSettingItem } from "../../../../../shared/models/integration/appsflyer/field-mapping-details";
import {
    CampaignService,
    FieldMappingService,
    PermissionService
} from "../../../../../shared/services/";
import { Response } from "@angular/http";
import { ActivatedRoute } from "@angular/router";
import { Permissions } from "../../../../../shared/constants";

export class MappingBaseComponent {
    campaignId: number;
    campaignName: string;
    errorMessage: string = '';
    isCampaignExistence: boolean = true;
    isLoading: boolean = false;
    fieldMappingItems: FieldMappingSettingItem[] = [];
    isNew: boolean = false;
    isCampaignEditPermitted = false;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService, protected permissionService: PermissionService ) {
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                this.isCampaignEditPermitted = hasPermission;
            }
        );
    }

    loadCampaignDetails() {
        this.route.params.subscribe(
            parameter => {
                this.resetAll();
                this.campaignId = parameter[ 'campaignId' ];

                this.campaignService.getCampaignName( this.campaignId )
                    .subscribe( ( campaignName: string ) => {
                            this.campaignName = campaignName;
                            if ( this.isNew ) {
                                this.setFieldMappingItemsDefault();
                            } else {
                                this.setFieldMappingItems();
                            }
                        },
                        error => {
                            this.handleError( error );
                        } )
            }
        )
    }

    setFieldMappingItems(): void {
        this.isLoading = true;
        this.fieldMappingService.getFieldMappingSetting( this.campaignId ).subscribe(
            ( fieldMappingItems: FieldMappingSettingItem[] ) => {

                this.fieldMappingItems = fieldMappingItems;
                this.isLoading = false;
            },
            error => {
                this.handleError( error );
            }
        );
    }

    setFieldMappingItemsDefault(): void {
        this.isLoading = true;
        this.fieldMappingService.getDefaultFieldMappingSetting().subscribe(
            ( fieldMappingItems: FieldMappingSettingItem[] ) => {

                this.fieldMappingItems = fieldMappingItems;
                this.isLoading = false;
            },
            error => {
                this.handleError( error );
            }
        );
    }

    protected resetAll(): void {
        this.isCampaignExistence = true;
        this.errorMessage = "";
    }

    protected handleError( error: Response, errorMessage: string = "" ): void {
        this.errorMessage = `${errorMessage} Please try again. <br><br>${error.text()}`;
        this.isLoading = false;
        this.fieldMappingItems = [];
        this.isCampaignExistence = false;
    }
}