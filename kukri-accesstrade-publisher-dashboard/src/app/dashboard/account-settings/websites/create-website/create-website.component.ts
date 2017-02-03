import { Component } from '@angular/core';
import { categoryGroups, maxCategoryNumber, websiteTypes } from '../../../../shared/constants';
import { ItemGroup, Item, Website } from '../../../../shared/models';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'create-website.component.html'
})

export class CreateWebsiteComponent {
    categoryGroups: ItemGroup[] = categoryGroups;
    maxCategoryNumber: number = maxCategoryNumber;
    websiteTypeGroups: ItemGroup[] = websiteTypes;
    website: Website = new Website();

    constructor() { }
    
    create() {
    }
}