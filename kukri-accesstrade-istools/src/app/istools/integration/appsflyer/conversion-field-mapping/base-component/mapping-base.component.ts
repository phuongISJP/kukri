import { FieldMappingSettingItem } from "../../../../../shared/models/integration/appsflyer/field-mapping-details";
import {
    CampaignService,
    FieldMappingService,
    PermissionService
} from "../../../../../shared/services/";
import { ActivatedRoute } from "@angular/router";
import { forkJoin } from "rxjs/observable/forkJoin";
import { Permissions } from "../../../../../shared/constants";

export class MappingBaseComponent {
    campaignId: number;
    campaignName: string;
    errorMessage: string = '';
    isCampaignExistence: boolean = true;
    isSuccess: boolean;
    isFailed: boolean = false;
    isLoading: boolean = false;
    fieldMappingItems: FieldMappingSettingItem[] = [];
    isNew: boolean = false;
    isCampaignEditPermitted = false;
    merchantCampaignEditName: string = Permissions.merchantCampaignEdit;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService, protected permissionService: PermissionService ) {
        this.permissionService.hasPermission( this.merchantCampaignEditName ).subscribe(
            hasPermission => {
                this.isCampaignEditPermitted = JSON.parse( hasPermission );
            }
        );
    }

    setCampaignDetails() {
        this.route.params.subscribe(
            parameter => {
                this.setAllValid();
                this.campaignId = parameter[ 'campaignId' ];

                if ( isNaN( this.campaignId ) || !this.campaignId ) {
                    this.isCampaignExistence = false;
                    this.setErrorMessage( 'Campaign id is not valid!' );
                } else {
                    this.campaignService.getCampaignName( this.campaignId )
                        .subscribe( ( campaignName: string ) => {
                                this.campaignName = campaignName;

                                if ( this.doesCampaignExist() ) {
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
                this.isLoading = false;
            }
        );
    }

    setFieldMappingItemsDefault(): void {
        this.isLoading = true;
        this.fieldMappingService.getFieldMappingSettingDefault().subscribe(
            ( fieldMappingItems: FieldMappingSettingItem[] ) => {

                this.fieldMappingItems = fieldMappingItems;
                this.isLoading = false;
            },
            error => {
                this.setErrorMessage( 'Error from server: ' + error.toString() );
                this.isLoading = false;
            }
        );
    }

    protected doesCampaignExist(): boolean {
        if ( !this.campaignName ) {
            this.setErrorMessage( 'Campaign does not exist!' );
            this.isCampaignExistence = false;
            this.fieldMappingItems = [];
        }
        return this.isCampaignExistence;
    }

    protected setAllValid(): void {
        this.isFailed = false;
        this.isCampaignExistence = true;
    }

    protected setErrorMessage( context: string ): void {
        this.errorMessage = context;
        this.isFailed = true;
    }
}