import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemGroup, Website } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'show-website.component.html'
})

export class ShowWebsiteComponent {
    website: Website = new Website();
    websiteCategories: string[] = [];
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private websiteService: WebsiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            let websiteId: number = parseInt( params['websiteId'] );
            this.websiteService.getWebsite( websiteId ).subscribe(
                (website: Website) => { 
                    this.website = website;
                    this.website.id = websiteId;
                    
                    for (let i:number = 0; i < this.website.categories.length; i++) {
                        this.websiteCategories.push(this.website.categories[i].name);
                    }
                    
                    this.isLoading = false; 
                },
                error => { 
                    this.isFailed = true; 
                    this.isLoading = false; 
                }
            );
        });
    }
}