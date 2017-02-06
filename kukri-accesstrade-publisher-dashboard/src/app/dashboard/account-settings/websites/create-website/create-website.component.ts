import { Component } from '@angular/core';
import { categoryGroups, hasCategoryGroups, websiteCategoryLimit, websiteTypes, hasWebsiteTypeGroups } from '../../../../shared/constants';
import { ItemGroup, Item, Website } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'create-website.component.html'
})

export class CreateWebsiteComponent {
    categoryGroups: ItemGroup[] = categoryGroups;
    hasCategoryGroups: boolean = hasCategoryGroups;
    selectedCategories: ItemGroup[] = [];
    websiteCategoryLimit: number = websiteCategoryLimit;
    
    websiteTypeGroups: ItemGroup[] = websiteTypes;
    hasWebsiteTypeGroups: boolean = hasWebsiteTypeGroups;
    selectedType: ItemGroup = websiteTypes[0];

    website: Website = new Website();
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor(private websiteService: WebsiteService) { }
    
    create() {
        this.isLoading = true;
        this.isFailed = false;
        
        this.website.type = this.selectedType.name;
        this.website.categories = [];
        for (let i:number = 0; i < this.selectedCategories.length; i++) {
            let item: Item = new Item(this.selectedCategories[i].name, this.selectedCategories[i].value);
            this.website.categories.push(item);
        }
        
        this.websiteService.createWebsite(this.website).subscribe(
                (createdWebsite: Website) => console.log(createdWebsite.id),
                error => {this.isFailed = true; this.isLoading = false;}
        );
    }
}