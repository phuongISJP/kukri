import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { hasCategoryChildren, siteCategoryLimit, siteTypes, hasSiteTypeChildren } from '../../../../shared/constants';
import { ItemGroup, Item, Site } from '../../../../shared/models';
import { SiteService, CategoryService } from '../../../../shared/services';
import { TranslateService } from 'ng2-translate';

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
    isFailed: boolean = false;
    alertSwitch: boolean = true;

    constructor(
        private router: Router,
        private siteService: SiteService,
        private translate: TranslateService,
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
        this.alertSwitch = !this.alertSwitch;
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