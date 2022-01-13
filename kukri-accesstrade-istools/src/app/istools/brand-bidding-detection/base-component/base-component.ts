import { OnInit } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { ActivatedRoute, Router } from "@angular/router";
import { forkJoin } from 'rxjs';
import {
    CampaignService,
    PermissionService,
    WorldCityDetailsService
} from "../../../shared/services/";
import {
    cityElementId,
    cityPlaceHolder,
    defaultWorldCityDetails,
    hasCityChildren,
    hasSearchCityButton,
    newLineHtml,
    Permissions,
    statesBoolean,
    statusBooleanValues
} from "../../../shared/constants/";
import {
    BrandBiddingSettingsDetails,
    CampaignNameAndCountryCode,
    Item
} from "../../../shared/models/";

export class BaseComponent implements OnInit {

    prefixErrorMessage: string = 'Failed to show the brand bidding settings. Please try again.';
    submitErrorMessage: string = 'Failed to submit the brand bidding settings. Please try again.';
    campaignId: number;
    campaignName: string;
    isPermissibleToEdit: boolean = true;
    isDetailPage: boolean = false;
    isNew: boolean = false;
    errorMessage: string = '';
    successMessage: string = '';
    alertSwitch: boolean = false;
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    buttonName: string = '';
    brandBiddingSettingsDetails: BrandBiddingSettingsDetails = null;
    statesBoolean = statesBoolean;
    statusBooleanValues = statusBooleanValues;
    inputKeyword: string = '';

    hasCityChildren: boolean = hasCityChildren;
    selectedCities: Item[] = [];
    cities: Item[] = [];
    hasSearchCityButton: boolean = hasSearchCityButton;
    cityElementId: string = cityElementId;
    cityPlaceHolder: string = cityPlaceHolder;

    constructor(
        protected route: ActivatedRoute,
        protected campaignService: CampaignService,
        protected permissionService: PermissionService,
        protected worldCityDetailsService: WorldCityDetailsService,
        protected router: Router ) {
    }

    ngOnInit() {
        forkJoin( [ this.permissionService.hasPermission( Permissions.merchantCampaignEdit ), 
                    this.permissionService.hasPermission( Permissions.brandBiddingDetectionSettingEdit ) ] )
            .subscribe(
                ( responseData: any[] ) => {
                    this.isPermissibleToEdit = responseData[0] || responseData[1];
                    if ( this.isPermissibleToEdit || this.isDetailPage ) {
                        this.loadCampaignDetails();
                    } else {
                        this.moveToDetailPage();
                    }
                },
                ( error: HttpErrorResponse ) => {
                    this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                }
            );
    }

    loadCampaignDetails() {
        this.isLoading = true;
        this.route.params.subscribe(
            parameter => {
                this.resetAll();
                this.campaignId = parameter['campaignId'];
                this.campaignService.getCampaignNameAndCountryCode( this.campaignId )
                    .subscribe(
                        campaignNameAndCountryCode => {
                            this.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails(0, [], statusBooleanValues.disable, [] );
                            this.campaignName = campaignNameAndCountryCode.campaignName;
                            if ( !this.isNew ) {
                                this.setBrandBiddingDetectionSettingDetail();
                            } else {
                                this.selectedCities = defaultWorldCityDetails[ campaignNameAndCountryCode.countryCode ].map(
                                    defaultWorldCity =>
                                        new Item( defaultWorldCity.city + "," + defaultWorldCity.country,
                                            defaultWorldCity.city )
                                );
                            }
                            this.isLoading = false;
                        },
                        ( error: HttpErrorResponse ) => {
                            this.handleError( `Campaign Name not found ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                            this.isLoading = false;
                        }
                    )
            }
        )
    }

    setBrandBiddingDetectionSettingDetail() {
        this.campaignService.getBrandBiddingDetectionSettingDetail( this.campaignId )
            .subscribe(( response: BrandBiddingSettingsDetails ) => {
                this.brandBiddingSettingsDetails = response;
                this.selectedCities = this.brandBiddingSettingsDetails.locations.map(
                        cityLocation => new Item( cityLocation.city + "," + cityLocation.country,
                                cityLocation.city ) );
                this.isLoading = false;
            },
            ( error: HttpErrorResponse ) => {
                if ( this.isPermissibleToEdit !== true ) {
                    this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                }
                this.isLoading = false;
            });
    }

    moveToDetailPage() {
        this.route.params.subscribe(
            parameter => {
                this.campaignId = parameter['campaignId'];
                this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route } );
            }
        )
    }

    handleError( errorMessage: string = "" ): void {
        this.errorMessage = errorMessage;
        this.isLoading = false;
    }

    remove( indexTobeRemoved: number ) {
        this.brandBiddingSettingsDetails.keywords
            .splice( indexTobeRemoved, 1 );
    }

    submitBrandBiddingKeywords() {
        this.isLoading = true;
        this.campaignService.upsertBrandBiddingDetectionSettingDetail(
            this.campaignId,
            this.brandBiddingSettingsDetails.keywords,
            this.selectedCities.map( selectedCity => selectedCity.value.toString() ),
            Boolean( JSON.parse( this.brandBiddingSettingsDetails.detectionStatus ) ) )
            .subscribe(() => {
                this.isLoading = false;
                this.moveToDetailPage();
            },
            ( error: HttpErrorResponse ) => {
                this.handleError( `${this.submitErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
            }
            );
    }

    addKeyword() {
        this.inputKeyword = this.inputKeyword.trim();
        this.inputKeyword.split('\n').forEach(keywordsByNewLine => {
            keywordsByNewLine.trim().split(',').forEach(keywordsByComma => {
                const inputKeyword = keywordsByComma.trim();
                if ( inputKeyword && this.brandBiddingSettingsDetails.keywords.indexOf( inputKeyword ) < 0 && inputKeyword.length > 0 ) {
                    this.brandBiddingSettingsDetails.keywords.push( inputKeyword );
                }
            });
        });
        this.inputKeyword = '';
    }

    isEnableAddButton() {
        return this.inputKeyword.trim().length != 0;
    }

    removeKeywords() {
        this.brandBiddingSettingsDetails.keywords = [];
    }

    isValid() {
        return this.isValidKeywords() && this.isValidCities();
    }

    isValidKeywords() {
        return this.brandBiddingSettingsDetails.detectionStatus == statusBooleanValues.disable
            || (this.brandBiddingSettingsDetails.detectionStatus == statusBooleanValues.enable
                && this.brandBiddingSettingsDetails.keywords.length > 0);
    }

    isValidCities() {
        return this.brandBiddingSettingsDetails.detectionStatus == statusBooleanValues.disable
            || (this.brandBiddingSettingsDetails.detectionStatus == statusBooleanValues.enable
                && this.selectedCities.length > 0);
    }

    loadCities( inputCondition: string ): void {
        this.isLoading = true;
        this.worldCityDetailsService.getWorldCitiesAndCountries( inputCondition )
            .subscribe(
                worldCitiesAndCountries => {
                    this.cities = worldCitiesAndCountries.map(
                        worldCityAndCounty => new Item( worldCityAndCounty.city + ',' + worldCityAndCounty.country,
                                worldCityAndCounty.city )
                    );
                    this.isLoading = false;
                },
                ( error: HttpErrorResponse ) => {
                    this.handleError( `World city is not found ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                    this.isLoading = false;
                }
            );
    }

    onCityChanged( selectedCities: Item[] ): void {
        this.selectedCities = selectedCities;
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = "";
    }
}