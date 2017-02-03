import { Component } from '@angular/core';
import { WEBSITES } from "../../../../shared/mocks/websites";
import { websiteStatus } from "../../../../shared/constants";
import { Website } from "../../../../shared/models";
import { ApiService, WebsiteService } from '../../../../shared/services';

/**
*   This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'list-website.component.html'
})

export class ListWebsiteComponent {
    
    websites: Website[];
    websiteStatus = websiteStatus;
    isFailed: boolean = false;
    
    constructor( private apiService: ApiService, private websiteService: WebsiteService ) { }
    
    ngOnInit() {
        this.websiteService.getWebsites().subscribe(
                websites => this.websites = websites,
                error => this.isFailed = true
        );
    }
}