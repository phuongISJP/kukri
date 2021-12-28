import {
    ComponentFactory,
    ComponentFactoryResolver,
    OnInit,
    ViewChild,
    ViewContainerRef
} from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { ActivatedRoute } from "@angular/router";
import { forkJoin } from "rxjs";
import { newLineHtml, Permissions } from '../../../shared/constants';
import { Country, FeaturedCampaign } from '../../../shared/models/';
import {
    CampaignService,
    CountryService,
    PermissionService
} from '../../../shared/services/';
import { DetailsTabComponent } from '../tabs/details/details-tab.component';
import { EditTabComponent } from '../tabs/edit/edit-tab.component';

export class BaseComponent implements OnInit {

    @ViewChild( 'featuredCampaignTabContent', { static: true, read: ViewContainerRef } )
    viewContainerRef: ViewContainerRef;

    permissionErrorMessage: string = 'Failed to edit the featured campaign setting. Please try again.';
    prefixErrorMessage: string = 'Failed to show the featured campaigns. Please try again.';
    errorMessage: string = '';
    isLoading: boolean = false;

    activeCountries: Country[] = [];
    selectedCountryCode: string = '';
    activeCountryCode: string = '';
    tabContent: string = '';

    featuredCampaigns: FeaturedCampaign[] = [];
    tabHeightCssName: string = '';

    constructor(
        protected route: ActivatedRoute,
        protected componentFactoryResolver: ComponentFactoryResolver,
        protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected permissionService: PermissionService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                if ( hasPermission ) {
                    this.route.queryParams.subscribe( params => {
                        this.selectedCountryCode = params.countryCode;
                    } );
                    forkJoin ( [ this.permissionService.isAllCountryDataAccessPermitted(), 
                        this.countryService.getStaffCountryCode(),
                        this.countryService.getActiveCountries() ] ).subscribe(
                            ( data: any[] ) => {
                                if ( this.selectedCountryCode == undefined ) {
                                    this.activeCountryCode = data[1];
                                    this.selectedCountryCode = data[1];
                                } else {
                                    this.activeCountryCode = this.selectedCountryCode;
                                }
                                if ( data[0] ) {
                                    this.activeCountries = data[2];
                                } else {
                                    const activeCountries: Country[] = [];
                                    activeCountries.push(
                                        data[2].find(activeCountry =>
                                            activeCountry.code === this.activeCountryCode
                                        )
                                    );
                                    this.activeCountries = activeCountries;
                                }
                                this.loadFeaturedCampaigns( this.activeCountryCode );
                                this.isLoading = false;
                            },
                            ( error: HttpErrorResponse ) => {
                                this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                                this.isLoading = false;
                            }
                        );
                } else {
                    this.handleError( this.permissionErrorMessage );
                    this.isLoading = false;
                }
            },
            ( error: HttpErrorResponse ) => {
                this.handleError( `${this.permissionErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                this.isLoading = false;
            }
        );
    }

    handleError( errorMessage: string = "" ) {
        this.errorMessage = errorMessage;
    }

    loadFeaturedCampaigns( countryCode: string ) {
        this.isLoading = true;
        this.featuredCampaigns = [];
        this.campaignService.getFeaturedCampaigns( countryCode ).subscribe(
            featuredCampaigns => {
                featuredCampaigns.forEach( (featuredCampaign, index) => {
                    if ( featuredCampaign.name != '' ) {
                        this.featuredCampaigns.push( new FeaturedCampaign(
                                index + 1,
                                Number( featuredCampaign.value ),
                                `[${featuredCampaign.value}] ${featuredCampaign.name}` ) );
                    }
                })
                this.isLoading = false;
                this.loadComponent();
            },
            ( error: HttpErrorResponse ) => {
                this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
                this.isLoading = false;
            }
        );
    }

    loadComponent() {
        this.viewContainerRef.clear();

        let componentFactory: ComponentFactory<any>;
        if ( this.tabContent == 'detail' ) {
            componentFactory = this.componentFactoryResolver.resolveComponentFactory( DetailsTabComponent );
            this.tabHeightCssName = 'tab-content-height-detail';
        } else if ( this.tabContent == 'edit' ) {
            componentFactory = this.componentFactoryResolver.resolveComponentFactory( EditTabComponent );
            this.tabHeightCssName = 'tab-content-height-edit';
        }

        let componentRef = this.viewContainerRef.createComponent( componentFactory );
        ( componentRef.instance ).featuredCampaigns = this.featuredCampaigns;
        ( componentRef.instance ).selectedCountryCode = this.activeCountryCode;

        if ( this.tabContent == 'edit' ) {
            ( componentRef.instance ).isUpsert = true;
        }
    }

    showTab( selectedCountryCode: string ) {
        this.activeCountryCode = selectedCountryCode;
        this.loadFeaturedCampaigns( selectedCountryCode );
    }
}