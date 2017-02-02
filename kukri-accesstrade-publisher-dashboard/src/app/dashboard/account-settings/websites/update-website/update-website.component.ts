import { Component } from '@angular/core';
import { WBESITE_TYPES } from "../../../../shared/mocks/website-type"
import { CATEGORIES } from '../../../../shared/mocks/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'update-website.component.html'
})

export class UpdateWebsiteComponent {
    websiteTypes = WBESITE_TYPES;
    categories = CATEGORIES;
}