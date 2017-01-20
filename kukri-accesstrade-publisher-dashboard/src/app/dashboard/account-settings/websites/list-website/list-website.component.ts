import { Component } from '@angular/core';
import { WEBSITES } from "../../../../shared/mocks/websites";
import { websiteStatus } from "../../../../shared/constants";

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'list-website.component.html'
})

export class ListWebsiteComponent {
    websites = WEBSITES;
    websiteStatus = websiteStatus;
}