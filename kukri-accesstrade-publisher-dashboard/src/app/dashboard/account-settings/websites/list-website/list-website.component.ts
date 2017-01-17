import { Component } from '@angular/core';
import { WEBSITES } from "../../../../shared/mock/websites";
import { WEBSITE_STATUS } from "../../../../shared/constants";

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'list-website.component.html'
})

export class ListWebsiteComponent {
    websites = WEBSITES;
    websiteStatus = WEBSITE_STATUS;
}