import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
    hasCategoryChildren,
    hasSiteTypeChildren,
    siteCategoryLimit,
    siteTypes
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

    site: Site = new Site();
    isLoading: boolean = false;
    alertFailSwitch: boolean = true;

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
        this.site.type = this.selectedType.name;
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
                        this.showFailedAlert();
                        this.isLoading = false;
                    }
                },
                error => {
                    this.showFailedAlert();
                    this.isLoading = false; 
                }
        );
    }
    private showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

}