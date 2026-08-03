import { ActivatedRoute, Router } from '@angular/router';
import { defaultFieldMapping, FieldMappingNames, Permissions } from '../../../../../shared';
import { CampaignConversionFieldMappings, CampaignConversionFieldMappingItem } from '../../../../../shared';
import { CampaignService, FieldMappingService, PermissionService } from '../../../../../shared';

export class MappingBaseComponent {
    private static BRANCH_CODE_MAPPING_KEY = 'branchCode';
    private static BRANCH_CODE_MAPPING_VALUE = 'branch_code';

    campaignId: number;
    campaignName: string;
    errorMessage = '';
    doesCampaignExist = true;
    isLoading = false;
    fieldMappingItems: CampaignConversionFieldMappings = null;
    isNew = false;
    isCampaignPermissibleToEdit = false;
    fieldMappingNames = FieldMappingNames;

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
                this.campaignId = parameter.campaignId;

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
                        } );
            }
        );
    }

    getDefaultFieldMapping() {
        return Object.assign( {}, defaultFieldMapping );
    }

    setFieldMappingItems(): void {
        this.isLoading = true;
        this.fieldMappingService.getFieldMappings( this.campaignId ).subscribe(
            ( fieldMappingItems: CampaignConversionFieldMappings ) => {

                this.fieldMappingItems = fieldMappingItems;
                if ( this.fieldMappingItems.customerType == undefined ) {
                    this.fieldMappingItems.customerType = defaultFieldMapping.customerType;
                }
                if ( this.fieldMappingItems.branchCode == undefined ) {
                    this.fieldMappingItems.branchCode = defaultFieldMapping.branchCode;
                }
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
            if ( key == MappingBaseComponent.BRANCH_CODE_MAPPING_KEY ) {
                this.resetBranchCodeInvalidValues( item );
                return;
            }
            if ( !item.value ) {
                item.value = null;
                item.isSplit = false;
                item.separator = null;
                item.targetIndex = null;
                item.length = null;
                return;
            }
            if ( !item.isSplit ) {
                item.separator = null;
                item.targetIndex = null;
            }
            item.length = null;
        });
    }

    resetBranchCodeInvalidValues( item: CampaignConversionFieldMappingItem ) {
        item.isSplit = false;
        item.separator = null;
        if ( item.targetIndex == null && item.length == null ) {
            item.value = null;
            return;
        }
        item.value = MappingBaseComponent.BRANCH_CODE_MAPPING_VALUE;
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = '';
    }

    handleError( error: Response, errorMessage: string = '' ): void {
        this.errorMessage = `${errorMessage} Please try again. <br><br>${error.text()}`;
        this.isLoading = false;
    }

    get areFieldMappingItemsInvalid(): boolean {
        return Object.keys( this.fieldMappingItems ).some(key => {
            const item: CampaignConversionFieldMappingItem = this.fieldMappingItems[key];
            if ( key == MappingBaseComponent.BRANCH_CODE_MAPPING_KEY ) {
                return ( item.targetIndex == null && item.length != null )
                    || ( item.targetIndex != null && item.length == null );
            }
            return ( item.isSplit && ( !item.separator || item.targetIndex == null ) )
                || false;
        });
    }

    get normalFieldMappingKeys(): string[] {
        if ( !this.fieldMappingItems ) {
            return [];
        }
        return Object.keys( this.fieldMappingItems )
            .filter( key => key != MappingBaseComponent.BRANCH_CODE_MAPPING_KEY );
    }

    get branchCodeMapping(): CampaignConversionFieldMappingItem {
        return this.fieldMappingItems
            ? this.fieldMappingItems.branchCode
            : null;
    }
}
