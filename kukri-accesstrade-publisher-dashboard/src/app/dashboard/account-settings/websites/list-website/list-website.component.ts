import { Component } from '@angular/core';
import { WEBSITES } from "../../../../shared/mocks/websites";
import { websiteStatus } from "../../../../shared/constants";
import { Website } from "../../../../shared/models";
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'list-website.component.html'
})

export class ListWebsiteComponent {
    
    websites: Website[];
    websiteStatus = websiteStatus;
    isLoading: boolean = false;
    isFailed: boolean = false;
    
    constructor( private websiteService: WebsiteService ) { }
    
    ngOnInit() {
        this.isLoading = true;
        
        this.websiteService.listWebsite().subscribe(
                websites => {this.websites = websites; this.isLoading = false;},
                error => {this.isFailed = true; this.isLoading = false;}
        );
    }
}