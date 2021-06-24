import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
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
import { SiteService, CategoryService, CountryService } from '../../../../shared/services';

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
    isUrlAccessibleValidationEnabled: boolean = true;

    httpsFacebookUrl: string = facebookUrl;
    httpFacebookUrl: string = 'http://facebook.com/';

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private siteService: SiteService,
        private categoryService: CategoryService,
        private countryService: CountryService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.categoryService.getCategories().subscribe( categories => {
            this.categoryGroups = categories;
        } );
        this.countryService.isUrlAccessibleValidationEnabled().subscribe( isUrlAccessibleValidationEnabled => {
            this.isUrlAccessibleValidationEnabled = isUrlAccessibleValidationEnabled;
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
        if ( this.isFacebookUrl( this.site.url ) || !this.isUrlAccessibleValidationEnabled ) {
            this.sendUpdateSiteRequest();
        } else {
            this.siteService.isAccessibleUrl( this.site.url ).subscribe(
                ( isAccessible: boolean ) => {
                    if ( isAccessible ) {
                        this.sendUpdateSiteRequest();
                    } else {
                        this.fetch( this.site.url ).subscribe( response => {
                            this.sendUpdateSiteRequest();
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

    sendUpdateSiteRequest(){
        this.isFailed = false;
        this.site.type = this.selectedType.name;
        this.site.traffic = this.selectedTraffic.name;
        this.site.leadGeneration = this.selectedLeadGeneration.name;
        this.site.categories = [];
        this.site.categories = this.selectedCategories.map( item => new Item( item.name, item.value ) );
        this.siteService.updateSite( this.site ).subscribe(
            ( updatedSite: Site ) => {
                if ( updatedSite && updatedSite.id > 0 ) {
                    this.router.navigate( ['/dashboard/account-settings/sites/show', updatedSite.id] );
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

    onSiteUrlChanged(){
        this.isFailedAccessUrl = false;
    }

    isFacebookUrl( siteUrl: string ): boolean {
        let url: string = siteUrl.toLowerCase();
        return ( url.startsWith( this.httpsFacebookUrl ) || url.startsWith( this.httpFacebookUrl ) );
    }
}