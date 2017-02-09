import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Postback, PostbackParameter } from '../../../../shared/models';
import { WebsiteService } from '../../../../shared/services';

@Component( {
    templateUrl: 'show-postback.component.html'
})

export class ShowPostbackComponent {
    websiteId: number;
    postback: Postback = new Postback();
    postbackUrl: string;
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private websiteService: WebsiteService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.websiteId = parseInt( params['websiteId'] );
            this.websiteService.getPostback( this.websiteId ).subscribe(
                ( postback: Postback ) => {
                    this.postback = postback;
                    this.postbackUrl = this.websiteService.generatePostbackUrl( this.postback.postbackParameters, this.postback.basePostbackUrl );
                    this.isLoading = false;
                },
                error => { this.isFailed = true; this.isLoading = false; }
            );
        });
    }
}