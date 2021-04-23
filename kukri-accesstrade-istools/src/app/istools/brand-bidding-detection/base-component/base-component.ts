import { ActivatedRoute, Router } from "@angular/router";
import { OnInit } from "@angular/core";
import { CampaignService, PermissionService } from "../../../shared/services/";
import { Permissions, statesBoolean, statusBooleanValues } from "../../../shared/constants/";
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
    brandBiddingSettingsDetails: BrandBiddingSettingsDetails = new BrandBiddingSettingsDetails(0, statusBooleanValues.disable, []);
    statesBoolean = statesBoolean;
    statusBooleanValues = statusBooleanValues;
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
                this.campaignId = parameter.campaignId;

                this.campaignService.getCampaignName( this.campaignId )
                    .subscribe( ( campaignName: string ) => {
                            this.campaignName = campaignName;
                            if ( !this.isNew ) {
                                this.setKeywordDetails();
                            }
                        },
                        error => {
                            this.handleError( error );
                        } )
            }
        )
    }

    setKeywordDetails() {
        this.brandBiddingSettingsDetails.brandBiddingKeywords = ["hello word", "lazada", "Tiki", "shopee"];
        this.brandBiddingSettingsDetails.campaignId = this.campaignId;
    }

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route } );
    }

    handleError( error: Response, errorMessage: string = "" ): void {
        this.errorMessage = `${errorMessage} Please try again. <br><br>${error.text()}`;
        this.isLoading = false;
    }

    remove( indexTobeRemoved: number ) {
        this.brandBiddingSettingsDetails.brandBiddingKeywords
            .splice( indexTobeRemoved, 1 );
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

        return this.brandBiddingSettingsDetails.state == statusBooleanValues.disable
            || (this.brandBiddingSettingsDetails.state == statusBooleanValues.enable
                && this.brandBiddingSettingsDetails.brandBiddingKeywords.length > 0);
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = "";
    }

}