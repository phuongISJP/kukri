import { FieldMappingSettingItem } from "../../../../../shared/models/integration/appsflyer/field-mapping-details";
import {
    CampaignService,
    FieldMappingService,
    PermissionService
} from "../../../../../shared/services/";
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

                            if ( this.isValidCampaignName() ) {
                                if ( this.isNew ) {
                                    this.setFieldMappingItemsDefault();
                                } else {
                                    this.setFieldMappingItems();
                                }
                            }
                        },
                        error => {
                            this.setErrorMessage( 'Error from server: ' + error.toString() );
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
                this.setErrorMessage( 'Error from server: ' + error.toString() );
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
                this.setErrorMessage( 'Error from server: ' + error.toString() );
            }
        );
    }

    protected isValidCampaignName(): boolean {
        if ( this.campaignName == null) {
            this.setErrorMessage( 'Campaign does not exist!' );
            this.isCampaignExistence = false;
            this.fieldMappingItems = [];
        }
        return this.isCampaignExistence;
    }

    protected resetAll(): void {
        this.isCampaignExistence = true;
        this.errorMessage = "";
    }

    protected setErrorMessage( errorMessage: string ): void {
        this.errorMessage = errorMessage;
        this.isLoading = false;
    }
}