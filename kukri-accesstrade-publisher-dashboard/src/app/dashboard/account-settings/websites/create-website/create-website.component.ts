import { Component } from '@angular/core';
import { categoryGroups, websiteCategoryLimit, websiteTypes } from '../../../../shared/constants';
import { ItemGroup, Website } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'create-website.component.html'
})

export class CreateWebsiteComponent {
    categoryGroups: ItemGroup[] = categoryGroups;    
    selectedCategories: ItemGroup[] = [];
    websiteCategoryLimit: number = websiteCategoryLimit;
    websiteTypeGroups: ItemGroup[] = websiteTypes;
    selectedType: ItemGroup = websiteTypes[0];
    website: Website = new Website();
    isFailed: boolean = false;

    constructor(private websiteService: WebsiteService) { }
    
    create() {
        this.isFailed = false;
        
        this.website.type = this.selectedType.name;
        for (let i:number = 0; i < this.selectedCategories.length; i++) {
            this.website.categories.push(this.selectedCategories[i].value);
        }
        
        this.websiteService.createWebsite(this.website).subscribe(
                createdWebsite => console.log(createdWebsite.siteId),
                error => this.isFailed = true
        );
    }
}