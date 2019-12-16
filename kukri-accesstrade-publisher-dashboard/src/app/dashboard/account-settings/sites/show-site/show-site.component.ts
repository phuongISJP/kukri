import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemGroup, Site } from '../../../../shared/models';
import { SiteService } from '../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';

@Component( {
    templateUrl: 'show-site.component.html'
})

export class ShowSiteComponent {
    site: Site = new Site();
    siteCategories: string[] = [];
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private siteService: SiteService, private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            let siteId: number = parseInt( params['siteId'] );
            this.siteService.getSite( siteId ).subscribe(
                (site: Site) => { 
                    this.site = site;
                    this.site.id = siteId;
                    
                    for (let i:number = 0; i < this.site.categories.length; i++) {
                        this.siteCategories.push(this.site.categories[i].name);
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