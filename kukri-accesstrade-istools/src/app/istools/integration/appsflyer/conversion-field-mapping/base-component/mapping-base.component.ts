import { ActivatedRoute, Router } from '@angular/router';
import { defaultFieldMapping, FieldMappingNames, Permissions } from '../../../../../shared';
import {
    CampaignConversionBranchCodeMapping,
    CampaignConversionFieldMappings,
    CampaignConversionFieldMappingItem
} from '../../../../../shared';
import { AlertService, CampaignService, FieldMappingService, PermissionService } from '../../../../../shared';

export class MappingBaseComponent {

    campaignId: number;
    campaignName: string;
    errorMessage = '';
    doesCampaignExist = true;
    isLoading = false;
    fieldMappingItems: CampaignConversionFieldMappings = null;
    branchCodeMapping: CampaignConversionBranchCodeMapping =
        new CampaignConversionBranchCodeMapping();
    isNew = false;
    isCampaignPermissibleToEdit = false;
    fieldMappingNames = FieldMappingNames;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService, protected permissionService: PermissionService, protected router: Router, protected alertService: AlertService ) {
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
                            this.setBranchCodeMapping();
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
                this.isLoading = false;
            },
            error => {
                this.fieldMappingItems = null;
                this.isLoading = false;
            }
        );
    }

    setBranchCodeMapping(): void {
        this.isLoading = true;
        this.fieldMappingService.getBranchCodeMapping( this.campaignId ).subscribe(
            ( branchCodeMapping: CampaignConversionBranchCodeMapping ) => {
                this.branchCodeMapping = branchCodeMapping
                    ? branchCodeMapping
                    : new CampaignConversionBranchCodeMapping();
                this.isLoading = false;
            },
            error => {
                this.branchCodeMapping = new CampaignConversionBranchCodeMapping();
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

    submitBranchCodeMapping() {
        if ( this.isBranchCodeMappingInvalid || this.isBranchCodeMappingEmpty ) {
            return;
        }
        this.isLoading = true;
        this.fieldMappingService.upsertBranchCodeMapping( this.campaignId,
            this.branchCodeMapping ).subscribe(
            () => {
                this.isLoading = false;
                this.alertService.showSuccess( 'Branch code settings saved successfully' );
            },
            error => {
                this.handleError( error );
                this.alertService.showError( 'Failed to save branch code settings. Please try again.' );
            }
        );
    }

    deleteBranchCodeMapping() {
        this.isLoading = true;
        this.fieldMappingService.deleteBranchCodeMapping( this.campaignId ).subscribe(
            () => {
                this.branchCodeMapping = new CampaignConversionBranchCodeMapping();
                this.isLoading = false;
                this.alertService.showSuccess( 'Branch code settings removed successfully' );
            },
            error => {
                this.handleError( error );
                this.alertService.showError( 'Failed to remove branch code settings. Please try again.' );
            }
        );
    }

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route });
    }

    resetInvalidValues( setting: CampaignConversionFieldMappings ) {
        Object.keys( setting ).forEach( key => {
            const item: CampaignConversionFieldMappingItem = setting[key];
            if ( !item.value ) {
                item.value = null;
                item.isSplit = false;
                item.separator = null;
                item.targetIndex = null;
                return;
            }
            if ( !item.isSplit ) {
                item.separator = null;
                item.targetIndex = null;
            }
        });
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
        if ( !this.fieldMappingItems ) {
            return false;
        }
        return Object.keys( this.fieldMappingItems ).some(key => {
            const item: CampaignConversionFieldMappingItem = this.fieldMappingItems[key];
            return ( item.isSplit && ( !item.separator || item.targetIndex == null ) )
                || false;
        });
    }

    get isBranchCodeMappingInvalid(): boolean {
        return ( !this.isValueSet( this.branchCodeMapping.targetIndex )
                && this.isValueSet( this.branchCodeMapping.length ) )
            || ( this.isValueSet( this.branchCodeMapping.targetIndex )
                && !this.isValueSet( this.branchCodeMapping.length ) );
    }

    get isBranchCodeMappingEmpty(): boolean {
        return ( !this.isValueSet( this.branchCodeMapping.targetIndex )
                && !this.isValueSet( this.branchCodeMapping.length ) )
            || ( this.branchCodeMapping.targetIndex == 0
                && this.branchCodeMapping.length == 0 );
    }

    get normalFieldMappingKeys(): string[] {
        if ( !this.fieldMappingItems ) {
            return [];
        }
        return Object.keys( this.fieldMappingItems );
    }

    private isValueSet( value: number ): boolean {
        return value != null && value.toString() != '';
    }
}
