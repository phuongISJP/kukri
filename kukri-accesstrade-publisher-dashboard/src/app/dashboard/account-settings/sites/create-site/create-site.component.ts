import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import {
    hasCategoryChildren,
    hasSiteTypeChildren,
    siteCategoryLimit,
    siteTypes,
    traffics,
    hasTrafficChildren,
    leadGenerations,
    hasLeadGenerationChildren,
    facebookUrl
} from '../../../../shared/constants';
import { Item, ItemGroup, Site } from '../../../../shared/models';
import { CategoryService, CountryService, SiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'create-site.component.html'
})

export class CreateSiteComponent {
    categoryGroups: ItemGroup[] = [];
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];
    siteCategoryLimit: number = siteCategoryLimit;

    siteTypeGroups: ItemGroup[] = siteTypes;
    hasSiteTypeChildren: boolean = hasSiteTypeChildren;
    selectedType: ItemGroup = siteTypes[0];

    trafficGroups: ItemGroup[] = traffics;
    hasTrafficChildren: boolean = hasTrafficChildren;
    selectedTraffic: ItemGroup = traffics[0];

    leadGenerationGroups: ItemGroup[] = leadGenerations;
    hasLeadGenerationChildren: boolean = hasLeadGenerationChildren;
    selectedLeadGeneration: ItemGroup = leadGenerations[0];

    site: Site = new Site();
    isLoading: boolean = false;
    isFailed: boolean = false;
    isFailedAccessUrl: boolean = false;
    isUrlAccessibleValidationEnabled: boolean = true;

    httpsFacebookUrl: string = facebookUrl;
    httpFacebookUrl: string = 'http://facebook.com/';

    constructor(
        private router: Router,
        private siteService: SiteService,
        private categoryService: CategoryService,
        private countryService: CountryService ) {
    }

    ngOnInit() {
        this.categoryService.getCategories().subscribe( categories => {
            this.categoryGroups = categories;
        } );
        this.countryService.isUrlAccessibleValidationEnabled().subscribe( isUrlAccessibleValidationEnabled => {
            this.isUrlAccessibleValidationEnabled = isUrlAccessibleValidationEnabled;
        } );
    }

    onTypeChanged(selectedType: ItemGroup) {
        this.selectedType = selectedType;
    }

    onCategoryChanged(selectedCategories: ItemGroup[]) {
        this.selectedCategories = selectedCategories;
    }

    create() {
        this.isLoading = true;
        if ( this.isFacebookUrl( this.site.url ) || !this.isUrlAccessibleValidationEnabled ) {
            this.sendCreateSiteRequest();
        } else {
            this.siteService.isAccessibleUrl( this.site.url ).subscribe(
                ( isAccessible: boolean ) => {
                    if ( isAccessible ) {
                        this.sendCreateSiteRequest();
                    } else {
                        this.fetch( this.site.url ).subscribe(
                            response => {
                                this.sendCreateSiteRequest();
                            },
                            error => {
                                this.isFailedAccessUrl = true;
                                this.isLoading = false;
                            }
                        );
                    }
                } );
        }
    }

    fetch( url: string ): Observable<any> {
        return Observable.from( fetch( url, { mode: 'no-cors' } ) );
    }

    sendCreateSiteRequest() {
        this.isFailed = false;
        this.site.type = this.selectedType.name;
        this.site.traffic = this.selectedTraffic.name;
        this.site.leadGeneration = this.selectedLeadGeneration.name;
        this.site.categories = [];
        this.site.categories = this.selectedCategories.map( item => new Item( item.name, item.value ) );
        this.siteService.createSite( this.site ).subscribe(
            ( createdSite: Site ) => {
                if ( createdSite && createdSite.id > 0 ) {
                    this.router.navigate( ['/dashboard/account-settings/sites/show', createdSite.id] );
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

    onTrafficChanged( selectedTraffic: ItemGroup ) {
        this.selectedTraffic = selectedTraffic;
    }

    onLeadGenerationChanged( selectedLeadGeneration: ItemGroup ) {
        this.selectedLeadGeneration = selectedLeadGeneration;
    }

    onSiteUrlChanged() {
        this.isFailedAccessUrl = false;
    }

    isFacebookUrl( siteUrl: string ): boolean {
        let url: string = siteUrl.toLowerCase();
        return ( url.startsWith( this.httpsFacebookUrl ) || url.startsWith( this.httpFacebookUrl ) );
    }
}