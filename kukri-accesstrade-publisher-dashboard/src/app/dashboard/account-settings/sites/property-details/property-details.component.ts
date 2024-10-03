import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PropertyTabPaths, Site, SiteService } from '../../../../shared';

@Component( {
    templateUrl: 'property-details.component.html',
    styleUrls: ['property-details.component.scss']
} )

export class PropertyDetailsComponent implements OnInit {

    constructor( private route: ActivatedRoute, private siteService: SiteService ) {
    }

    site: Site = new Site();
    siteCategories: string[] = [];
    isLoading = false;
    isFailed = false;

    protected readonly PropertyTabPaths = PropertyTabPaths;

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            const siteId: number = parseInt( params['siteId'] );
            this.siteService.getSite( siteId ).subscribe(
                ( site: Site ) => {
                    this.site = site;
                    this.site.id = siteId;
                    this.site.categories.forEach( category => {
                        this.siteCategories.push( category.name );
                    } );
                    this.siteService.siteDetails.next( site );
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        } );
    }
}
