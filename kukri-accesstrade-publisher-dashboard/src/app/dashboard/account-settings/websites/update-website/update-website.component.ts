import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { categoryGroups, hasCategoryGroups, websiteCategoryLimit, websiteTypes, hasWebsiteTypeGroups } from '../../../../shared/constants';
import { ItemGroup, Item, Website } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'update-website.component.html'
})

export class UpdateWebsiteComponent {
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

    constructor(private route: ActivatedRoute, private websiteService: WebsiteService) { }
    
    ngOnInit() {
        this.isLoading = true;
        
        this.route.params.subscribe(params => {
            this.website.id = parseInt(params['websiteId']);
            this.websiteService.getWebsite(this.website.id).subscribe(
                    (website: Website) => {this.website = website; this.isLoading = false;},
                    error => {this.isFailed = true; this.isLoading = false;}
            );
         });
    }
    
    update() {
        this.isLoading = true;
        this.isFailed = false;
        
        this.website.type = this.selectedType.name;
        this.website.categories = [];
        for (let i:number = 0; i < this.selectedCategories.length; i++) {
            let item: Item = new Item(this.selectedCategories[i].name, this.selectedCategories[i].value);
            this.website.categories.push(this.selectedCategories[i]);
        }
        
        this.websiteService.updateWebsite(this.website).subscribe(
                (isUpdated: boolean) => console.log(isUpdated),
                error => {this.isFailed = true; this.isLoading = false;}
        );
    }
}