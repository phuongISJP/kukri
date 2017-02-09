import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { categoryGroups, hasCategoryChildren, websiteCategoryLimit, websiteTypes, hasWebsiteTypeChildren } from '../../../../shared/constants';
import { ItemGroup, Item, Website } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'update-website.component.html'
})

export class UpdateWebsiteComponent {
    categoryGroups: ItemGroup[] = categoryGroups;
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];
    websiteCategoryLimit: number = websiteCategoryLimit;

    websiteTypeGroups: ItemGroup[] = websiteTypes;
    hasWebsiteTypeChildren: boolean = hasWebsiteTypeChildren;
    selectedType: ItemGroup = websiteTypes[0];

    website: Website = new Website();
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private router: Router, private route: ActivatedRoute, private websiteService: WebsiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            let websiteId: number = parseInt( params['websiteId'] );
            this.websiteService.getWebsite( websiteId ).subscribe(
                ( website: Website ) => {
                    this.website = website;
                    this.website.id = websiteId;
                    
                    for ( let i: number = 0; i < websiteTypes.length; i++ ) {
                        if (this.website.type == websiteTypes[i].name) {
                            this.selectedType = websiteTypes[i];
                        }
                    }
                    
                    for ( let i: number = 0; i < this.website.categories.length; i++ ) {
                        let itemGroup: ItemGroup = new ItemGroup( this.website.categories[i].name, this.website.categories[i].value );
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
        
        this.website.type = this.selectedType.name;
        this.website.categories = [];
        for ( let i: number = 0; i < this.selectedCategories.length; i++ ) {
            let item: Item = new Item( this.selectedCategories[i].name, this.selectedCategories[i].value );
            this.website.categories.push( item );
        }

        this.websiteService.updateWebsite( this.website ).subscribe(
            ( updatedWebsite: Website ) => {
                if (updatedWebsite && updatedWebsite.id > 0) {
                    this.router.navigate(['/dashboard/account-settings/websites/show', updatedWebsite.id]);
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
}