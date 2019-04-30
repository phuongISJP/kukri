import { FieldMappingSettingItem } from "../../../../../shared/models/integration/appsflyer/field-mapping-details";
import { CampaignService, FieldMappingService } from "../../../../../shared/services/";
import { ActivatedRoute } from "@angular/router";
import { forkJoin } from "rxjs/observable/forkJoin";

export class MappingBaseComponent {
    protected campaignId: number;
    protected campaignName: string;
    protected errorMessage: string = '';
    protected doesCampaignExist: boolean = true;
    protected isSuccess: boolean;
    protected isFailed: boolean = false;
    protected isLoading: boolean = false;
    protected fieldMappingItems: FieldMappingSettingItem[] = [];
    protected isNew: boolean = false;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected fieldMappingService: FieldMappingService ) {
    }

    setCampaignDetails() {
        this.route.params.subscribe(
            parameter => {
                this.setValid();
                this.campaignId = parameter[ 'campaignId' ];
                if ( isNaN( this.campaignId ) ) {
                    this.setErrorMessage( 'Campaign id is not a number' );
                    return;
                }
                this.campaignService.getCampaignName( this.campaignId )
                    .subscribe( ( campaignName: string ) => {
                            this.campaignName = campaignName;
                            this.validateCampaignIdAndName();
                            if ( this.isFailed || !this.doesCampaignExist ) {
                                this.fieldMappingItems = [];
                                return;
                            }
                            if ( this.isNew ) {
                                this.setFieldMappingItemsDefault();
                            } else {
                                this.setFieldMappingItems();
                            }
                        },
                        error => {
                            this.setErrorMessage( 'Campaign does not exist!' );
                        } )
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

    setFieldMappingItemsDefault() {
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

    validateCampaignIdAndName() {
        if ( !this.campaignId || !this.campaignName ) {
            this.setErrorMessage( 'Campaign does not exist!' );
            this.doesCampaignExist = false;
        }
    }

    setErrorMessage( context: string ) {
        this.errorMessage = context;
        this.isFailed = true;
    }

    setValid() {
        this.isFailed = false;
        this.doesCampaignExist = true;
    }
}