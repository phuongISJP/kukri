import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import { defaultFieldMapping, FieldMappingNames, Permissions } from "../../../../../shared/constants";
import { CampaignConversionFieldMappings, CampaignConversionFieldMappingItem } from "../../../../../shared/models/";
import { CampaignService, FieldMappingService, PermissionService } from "../../../../../shared/services/";

export class MappingBaseComponent {
    campaignId: number;
    campaignName: string;
    errorMessage: string = '';
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    fieldMappingItems: CampaignConversionFieldMappings = null;
    isNew: boolean = false;
    isCampaignPermissibleToEdit = false;
    fieldMappingNames = FieldMappingNames;
    isFieldMappingItemsValid: boolean = false;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService, protected permissionService: PermissionService, protected router: Router ) {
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
                this.campaignId = parameter[ 'campaignId' ];

                this.campaignService.getCampaignName( this.campaignId )
                    .subscribe( ( campaignName: string ) => {
                            this.campaignName = campaignName;
                            if ( this.isNew ) {
                                this.fieldMappingItems = this.getDefaultFieldMapping();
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

    getDefaultFieldMapping() {
        return Object.assign( {}, defaultFieldMapping );
    }

    setFieldMappingItems(): void {
        this.isLoading = true;
        this.fieldMappingService.getFieldMappings( this.campaignId ).subscribe(
            ( fieldMappingItems: CampaignConversionFieldMappings ) => {

                this.fieldMappingItems = fieldMappingItems;
                this.isLoading = false;
            },
            error => {
                this.fieldMappingItems = null;
                this.isLoading = false;
            }
        );
    }

    submitFieldMapping() {
        this.isLoading = true;
        this.resetInvalidValues( this.fieldMappingItems );
        this.fieldMappingService.upsert( this.campaignId, this.fieldMappingItems ).subscribe(
            () => {
                this.isLoading = false;
                this.moveToDetailPage();
            },
            error => {
                this.handleError(error);
            }
        );
    }

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route });
    }

    resetInvalidValues( setting: CampaignConversionFieldMappings ) {
        Object.keys( setting ).forEach( key => {
            const item: CampaignConversionFieldMappingItem = setting[key];
            if ( !item.isSplit || !item.value ) {
                item.separator = null;
                item.targetIndex = null;
                if (!item.value) {
                    item.value = null;
                    item.isSplit = false;
                }
            }
        });
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = "";
    }

    handleError( error: Response, errorMessage: string = "" ): void {
        this.errorMessage = `${errorMessage} Please try again. <br><br>${error.text()}`;
        this.isLoading = false;
    }

    validateFieldMappingItems(): void {
        for ( let field in this.fieldMappingItems ){
            const item: CampaignConversionFieldMappingItem = this.fieldMappingItems[field];
            if ( item.isSplit && ( !item.separator || !item.targetIndex ) ) {
                this.isFieldMappingItemsValid = false;
                break;
            } else {
                this.isFieldMappingItemsValid = true;
            }
        }
    }
}