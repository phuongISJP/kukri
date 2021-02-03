import { Component } from '@angular/core';
import { Router } from '@angular/router';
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
import { CategoryService, SiteService } from '../../../../shared/services';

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
    isFailedAccessUrl = false;

    constructor(
        private router: Router,
        private siteService: SiteService,
        private categoryService: CategoryService ) {
    }

    ngOnInit() {
        this.categoryService.getCategories().subscribe( categories => {
            this.categoryGroups = categories;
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
        this.isFailed = false;

        this.site.type = this.selectedType.name;
        this.site.traffic = this.selectedTraffic.name;
        this.site.leadGeneration = this.selectedLeadGeneration.name;
        this.site.categories = [];
        for (let i:number = 0; i < this.selectedCategories.length; i++) {
            let item: Item = new Item(this.selectedCategories[i].name, this.selectedCategories[i].value);
            this.site.categories.push(item);
        }

        this.siteService.createSite(this.site).subscribe(
                (createdSite: Site) => {
                    if (createdSite && createdSite.id > 0) {
                        this.router.navigate(['/dashboard/account-settings/sites/show', createdSite.id]);
                    } else {
                        this.isFailed = true;
                        this.isLoading = false;
                    }
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false; 
                }
        );
    }

    onTrafficChanged( selectedTraffic: ItemGroup ) {
        this.selectedTraffic = selectedTraffic;
    }

    onLeadGenerationChanged( selectedLeadGeneration: ItemGroup ) {
        this.selectedLeadGeneration = selectedLeadGeneration;
    }

    validateSiteUrl() {
        if ( this.isFacebookUrl() ) {
            this.create();
        } else {
            this.isLoading = true;
            this.siteService.isAccesableUrl( this.site.url ).subscribe(
                ( isAccessableUrl: boolean ) => {
                    if ( isAccessableUrl ) {
                        this.isLoading = false; 
                        this.create();
                    } else {
                        this.isFailedAccessUrl = true;
                        this.isLoading = false; 
                    }
                } );
        }
    }

    onSiteUrlChanged() {
        this.isFailedAccessUrl = false;
    }

    isFacebookUrl(): boolean {
        return this.site.url.startsWith( facebookUrl );
    }
}