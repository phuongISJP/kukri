import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { categoryGroups, hasCategoryChildren, websiteCategoryLimit, websiteTypes, hasWebsiteTypeChildren } from '../../../../shared/constants';
import { ItemGroup, Item, Website } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'create-website.component.html'
})

export class CreateWebsiteComponent {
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

    constructor(private router: Router, private websiteService: WebsiteService) { }
    
    onTypeChanged(selectedType: ItemGroup) {
        this.selectedType = selectedType;
    }
    
    onCategoryChanged(selectedCategories: ItemGroup[]) {
        this.selectedCategories = selectedCategories;
    }
    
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
                (createdWebsite: Website) => {
                    if (createdWebsite && createdWebsite.id > 0) {
                        this.router.navigate(['/dashboard/account-settings/websites/show', createdWebsite.id]);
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