import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
    hasCategoryChildren,
    siteCategoryLimit,
    siteTypes,
    hasSiteTypeChildren,
    facebookUrl,
    traffics,
    hasTrafficChildren,
    leadGenerations,
    hasLeadGenerationChildren
} from '../../../../shared/constants';
import { ItemGroup, Item, Site } from '../../../../shared/models';
import { SiteService, CategoryService } from '../../../../shared/services';

@Component( {
    templateUrl: 'update-site.component.html'
})

export class UpdateSiteComponent {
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
        private route: ActivatedRoute,
        private siteService: SiteService,
        private categoryService: CategoryService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.categoryService.getCategories().subscribe( categories => {
            this.categoryGroups = categories;
        } );
        this.route.params.subscribe( params => {
            let siteId: number = parseInt( params['siteId'] );
            this.siteService.getSite( siteId ).subscribe(
                ( site: Site ) => {
                    this.site = site;
                    this.site.id = siteId;
                    
                    for ( let i: number = 0; i < siteTypes.length; i++ ) {
                        if (this.site.type == siteTypes[i].name) {
                            this.selectedType = siteTypes[i];
                        }
                    }

                    for ( let i: number = 0; i < traffics.length; i++ ) {
                        if (this.site.traffic == traffics[i].name) {
                            this.selectedTraffic = traffics[i];
                        }
                    }

                    for ( let i: number = 0; i < leadGenerations.length; i++ ) {
                        if (this.site.leadGeneration == leadGenerations[i].name) {
                            this.selectedLeadGeneration = leadGenerations[i];
                        }
                    }

                    for ( let i: number = 0; i < this.site.categories.length; i++ ) {
                        let itemGroup: ItemGroup = new ItemGroup( this.site.categories[i].name, this.site.categories[i].value );
                        this.selectedCategories.push( itemGroup );
                    }

                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        });
    }
    
    onTypeChanged(selectedType: ItemGroup) {
        this.selectedType = selectedType;
    }
    
    onCategoryChanged(selectedCategories: ItemGroup[]) {
        this.selectedCategories = selectedCategories;
    }

    update() {
        this.isLoading = true;
        this.isFailed = false;
        
        this.site.type = this.selectedType.name;
        this.site.traffic = this.selectedTraffic.name;
        this.site.leadGeneration = this.selectedLeadGeneration.name;
        this.site.categories = [];
        for ( let i: number = 0; i < this.selectedCategories.length; i++ ) {
            let item: Item = new Item( this.selectedCategories[i].name, this.selectedCategories[i].value );
            this.site.categories.push( item );
        }

        this.siteService.updateSite( this.site ).subscribe(
            ( updatedSite: Site ) => {
                if (updatedSite && updatedSite.id > 0) {
                    this.router.navigate(['/dashboard/account-settings/sites/show', updatedSite.id]);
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
            this.update();
        } else {
            this.isLoading = true;
            this.siteService.isAccesableUrl( this.site.url ).subscribe(
                ( isAccessableUrl: boolean ) => {
                    if ( isAccessableUrl ) {
                        this.isLoading = false;
                        this.update();
                    } else {
                        this.isFailedAccessUrl = true;
                        this.isLoading = false;
                    }
                } );
        }
    }

    onSiteUrlChanged(){
        this.isFailedAccessUrl = false;
    }

    isFacebookUrl(): boolean {
        return this.site.url.startsWith(facebookUrl);
    }
}