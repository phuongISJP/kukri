import { ActivatedRoute, Router } from "@angular/router";
import { OnInit } from "@angular/core";
import { CampaignService, PermissionService } from "../../../shared/services/";
import { Permissions, states, statusValues } from "../../../shared/constants/";
import { BrandBiddingSettingsDetails } from "../../../shared/models/";

export class BaseComponent implements OnInit {
    campaignId: number;
    campaignName: string;
    isPermissibleToEdit: boolean = true;
    isNew: boolean = false;
    errorMessage: string = '';
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    buttonName: string = '';
    brandBiddingKeywords: string[] = [];
    brandBiddingSettingsDetails: BrandBiddingSettingsDetails = new BrandBiddingSettingsDetails(0, statusValues.disable, []);
    states = states;
    inputKeyword: string = '';

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService, protected permissionService: PermissionService, protected router: Router ) {
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                this.isPermissibleToEdit = hasPermission;
            }
        );
    }

    ngOnInit() {
    }

    loadCampaignDetails() {
        this.route.params.subscribe(
            parameter => {
                this.resetAll();
                this.campaignId = parameter['campaignId'];

                this.campaignService.getCampaignName( this.campaignId )
                    .subscribe( ( campaignName: string ) => {
                            this.campaignName = campaignName;
                            if ( !this.isNew ) {
                                this.setFieldMappingItems();
                            }
                        },
                        error => {
                            this.handleError( error );
                        } )
            }
        )
    }

    setFieldMappingItems() {
        this.brandBiddingKeywords = ["hello word", "lazada", "Tiki", "shopee"];
        this.brandBiddingSettingsDetails.brandBiddingKeywords = this.brandBiddingKeywords;
        this.brandBiddingSettingsDetails.campaignId = this.campaignId;
    }

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route } );
    }

    handleError( error: Response, errorMessage: string = "" ): void {
        this.errorMessage = `${errorMessage} Please try again. <br><br>${error.text()}`;
        this.isLoading = false;
    }

    remove( element: string ) {
        let indexTobeRemove: number = this.brandBiddingSettingsDetails.brandBiddingKeywords
            .indexOf( element );
        this.brandBiddingSettingsDetails.brandBiddingKeywords
            .splice( indexTobeRemove, 1 );
    }

    submitBrandBiddingKeywords() {
        console.log(this.brandBiddingSettingsDetails);
    }

    addKeyword() {
        if ( this.inputKeyword && this.brandBiddingSettingsDetails.brandBiddingKeywords.indexOf( this.inputKeyword.trim() ) < 0 ) {
            this.brandBiddingSettingsDetails.brandBiddingKeywords.push( this.inputKeyword );
        }
        this.inputKeyword = '';
    }

    isValid() {
        return this.brandBiddingSettingsDetails.state == statusValues.disable
            || (this.brandBiddingSettingsDetails.state == statusValues.enable
                && this.brandBiddingSettingsDetails.brandBiddingKeywords.length > 0);
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = "";
    }

}