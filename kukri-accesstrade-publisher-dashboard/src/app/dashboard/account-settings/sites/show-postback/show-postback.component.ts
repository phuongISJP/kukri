import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Postback, PostbackParameter } from '../../../../shared/models';
import { SiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'show-postback.component.html'
})

export class ShowPostbackComponent {
    siteId: number;
    postback: Postback = new Postback();
    postbackUrl: string;
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.siteId = parseInt( params['siteId'] );
            this.siteService.getPostback( this.siteId ).subscribe(
                ( postback: Postback ) => {
                    this.postback = postback;
                    this.postbackUrl = this.siteService.generatePostbackUrl( this.postback.postbackParameters, this.postback.basePostbackUrl );
                    this.isLoading = false;
                },
                error => { this.isFailed = true; this.isLoading = false; }
            );
        });
    }
}