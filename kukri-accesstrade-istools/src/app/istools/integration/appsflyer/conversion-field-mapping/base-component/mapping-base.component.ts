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
    protected campaignId: number;
    protected campaignName: string;
    protected errorMessage: string = '';
    protected isCampaignExistence: boolean = true;
    protected isSuccess: boolean;
    protected isFailed: boolean = false;
    protected isLoading: boolean = false;
    protected fieldMappingItems: FieldMappingSettingItem[] = [];
    protected isNew: boolean = false;
    protected isCampaignEditPermitted = false;
    private merchantCampaignEditName: string = Permissions.merchantCampaignEdit;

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
                                this.setErrorMessage( 'Campaign does not exist!' );
                            } )
                }
            }
        )
    }

    setFieldMappingItems(): void {
        this.isLoading = true;
        const fieldMappingDataIndex: number = 0;
        forkJoin( [ this.fieldMappingService.getFieldMappingSetting( this.campaignId ) ] ).subscribe(
            ( responseData: any ) => {

                this.fieldMappingItems = responseData[ fieldMappingDataIndex ];
                this.isLoading = false;
            },
            error => {
                this.setErrorMessage( 'Could not get the field mapping setting!' );
                this.isLoading = false;
            }
        );
    }

    setFieldMappingItemsDefault(): void {
        this.isLoading = true;
        const fieldMappingDataIndex: number = 0;
        forkJoin( [ this.fieldMappingService.getFieldMappingSettingDefault() ] ).subscribe(
            ( responseData: any ) => {

                this.fieldMappingItems = responseData[ fieldMappingDataIndex ];
                this.isLoading = false;
            },
            error => {
                this.setErrorMessage( 'Could not get the field mapping setting default!' );
                this.isLoading = false;
            }
        );
    }

    doesCampaignExist(): boolean {
        if ( !this.campaignName ) {
            this.setErrorMessage( 'Campaign does not exist!' );
            this.isCampaignExistence = false;
            this.fieldMappingItems = [];
        }
        return this.isCampaignExistence;
    }

    setErrorMessage( context: string ): void {
        this.errorMessage = context;
        this.isFailed = true;
    }

    setAllValid(): void {
        this.isFailed = false;
        this.isCampaignExistence = true;
    }
}