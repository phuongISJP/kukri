import { Component } from '@angular/core';
import { WBESITE_TYPES } from "../../../../shared/mocks/website-type"
import { CATEGORIES } from '../../../../shared/mocks/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'show-website.component.html'
})

export class ShowWebsiteComponent {
    websiteTypes = WBESITE_TYPES;
    categories = CATEGORIES;
}