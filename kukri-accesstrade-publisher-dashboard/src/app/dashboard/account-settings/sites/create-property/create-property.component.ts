import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import {
    AccountTabPath,
    CategoryService,
    CountryService,
    hasCategoryChildren,
    hasLeadGenerationChildren,
    hasSiteTypeChildren,
    hasTrafficChildren,
    Item,
    ItemGroup,
    leadGenerations, PagesService,
    PropertyTabPaths,
    Site,
    siteCategoryLimit,
    SiteService,
    siteTypes,
    traffics,
} from '../../../../shared';

@Component( {
    templateUrl: 'create-property.component.html',
    styleUrls: ['../../account-settings.component.scss', 'create-property.component.scss']
})

export class CreatePropertyComponent implements OnInit {

    constructor(
        private router: Router,
        private siteService: SiteService,
        private categoryService: CategoryService,
        private countryService: CountryService,
        private pageService: PagesService
        ) {
        this.pageService.pageTitle.next('Create Property');
    }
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
    propertyEmpty: boolean = false;

    protected readonly PropertyTabPaths = PropertyTabPaths;

    ngOnInit() {
        this.categoryService.getCategories().subscribe( categories => {
            this.categoryGroups = categories;
        } );
        this.countryService.isUrlAccessibleValidationEnabled().subscribe( isUrlAccessibleValidationEnabled => {
            this.isUrlAccessibleValidationEnabled = isUrlAccessibleValidationEnabled;
        } );
        this.siteService.sitesIsEmpty$.subscribe( isEmpty => {
            this.propertyEmpty = isEmpty;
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
        if ( this.isUrlAccessibleValidationEnabled ) {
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
        } else {
            this.sendCreateSiteRequest();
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
                    this.router.navigate( [PropertyTabPaths.details, createdSite.id] );
                    this.siteService.reloadSites();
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

    goBack() {
        if ( this.propertyEmpty) {
            this.router.navigate( [AccountTabPath.profile] );
        } else {
            this.router.navigate( [PropertyTabPaths.list] );
        }
    }
}
