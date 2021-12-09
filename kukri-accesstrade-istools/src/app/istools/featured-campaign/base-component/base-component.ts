import { HttpErrorResponse } from "@angular/common/http";
import { ActivatedRoute } from "@angular/router";
import {
    ComponentFactory,
    ComponentFactoryResolver,
    OnInit,
    ViewChild,
    ViewContainerRef
} from "@angular/core";
import { newLineHtml } from '../../../shared/constants';
import { Country, FeaturedCampaign } from '../../../shared/models/';
import { CountryService } from '../../../shared/services/';
import { DetailsTabComponent } from '../tabs/details/details-tab.component';
import { EditTabComponent } from '../tabs/edit/edit-tab.component';

export class BaseComponent implements OnInit {

    @ViewChild( 'featuredCampaignTabContent', { static: true, read: ViewContainerRef } )
    viewContainerRef: ViewContainerRef;

    prefixErrorMessage: string = 'Failed to show the active countries. Please try again.';
    errorMessage: string = '';

    activeCountries: Country[] = [];
    activeCountryCode: string = '';
    tabContent: string = '';

    featuredCampaigns: FeaturedCampaign[] = [];
    tabHeightCssName: string = '';

    constructor(
        protected route: ActivatedRoute,
        protected componentFactoryResolver: ComponentFactoryResolver,
        protected countryService: CountryService ) {
    }

    ngOnInit() {
        this.route.params.subscribe(
            parameter => {
                this.activeCountryCode = parameter['countryCode'];
            }
        );
        this.countryService.getActiveCountries().subscribe(
            countries => {
                this.activeCountries = countries;
                let country: Country = this.activeCountries.find(
                    activeCountry => 
                        activeCountry.code === this.activeCountryCode
                );
                if ( country == undefined ) {
                    this.activeCountryCode = countries[0].code;
                }
            },
            ( error: HttpErrorResponse ) => {
                this.handleError( `${this.prefixErrorMessage} ${newLineHtml}${newLineHtml} ${JSON.stringify( error.error )}` );
            }
        );
        this.loadFeaturedCampaigns( this.activeCountryCode );
        this.loadComponent();
    }

    handleError( errorMessage: string = "" ) {
        this.errorMessage = errorMessage;
    }

    loadFeaturedCampaigns( countryCode: string ) {
        let registeredFeaturedCampaigns: FeaturedCampaign[] = [];
        registeredFeaturedCampaigns.push( new FeaturedCampaign( 1, 312, 'Bhinneka' ) );
        registeredFeaturedCampaigns.push( new FeaturedCampaign( 2, 11, 'StarPrice Article Share Campaign' ) );
        registeredFeaturedCampaigns.push( new FeaturedCampaign( 3, 17, 'Perfect Beauty - Solusi Produk Kecantikan Terlengkap di Indonesia' ) );
        registeredFeaturedCampaigns.push( new FeaturedCampaign( 4, 207, 'Zataru The Most Compelete Perfume Store' ) );
        registeredFeaturedCampaigns.push( new FeaturedCampaign( 5, 0, '' ) );
        registeredFeaturedCampaigns.push( new FeaturedCampaign( 6, 0, '' ) );
        if ( countryCode == 'SG' ) {
            registeredFeaturedCampaigns = [];
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 1, 312, 'Bhinneka' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 2, 11, 'StarPrice Article Share Campaign' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 3, 17, 'Perfect Beauty - Solusi Produk Kecantikan Terlengkap di Indonesia' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 4, 0, '' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 5, 0, '' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 6, 0, '' ) );
        } else if ( countryCode == 'MY' ) {
            registeredFeaturedCampaigns = [];
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 1, 312, 'Bhinneka' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 2, 17, 'Perfect Beauty - Solusi Produk Kecantikan Terlengkap di Indonesia' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 3, 0, '' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 4, 0, '' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 5, 0, '' ) );
            registeredFeaturedCampaigns.push( new FeaturedCampaign( 6, 0, '' ) );
        }

        this.featuredCampaigns = [];
        registeredFeaturedCampaigns.forEach((registeredFeaturedCampaign, index) => {
            let campaignName = '';
            if ( registeredFeaturedCampaign.campaignName != '' ) {
                campaignName = `[${registeredFeaturedCampaign.campaignId}] ${registeredFeaturedCampaign.campaignName}`;
            }
            this.featuredCampaigns.push(new FeaturedCampaign( index + 1, registeredFeaturedCampaign.campaignId, campaignName ) );
        })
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
    }

    showTab( selectedCountryCode: string ) {
        this.activeCountryCode = selectedCountryCode;
        this.loadFeaturedCampaigns( selectedCountryCode );
        this.loadComponent();
    }
}