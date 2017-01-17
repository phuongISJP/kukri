import { Component } from '@angular/core';
import { WBESITE_TYPES } from "../../../../shared/mock/website-type"
import { CATEGORIES } from '../../../../shared/mock/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'create-website.component.html'
})

export class CreateWebsiteComponent {
    websiteTypes = WBESITE_TYPES;
    categories = CATEGORIES;
}