import {Component, OnInit} from '@angular/core';
import {Link, LinkService, SiteService} from '../../../shared';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonComponent} from '../common/common.component';

@Component({
    templateUrl: '../common/common.component.html',
    styleUrls: ['../link.component.scss']
})
export class LinkDetailsComponent extends CommonComponent implements OnInit {

    titlePage = 'Edit Link';
    submitButton = 'Update';
    successfulMessage = 'Link updated successful';

    constructor(protected linkService: LinkService,
                protected siteService: SiteService,
                protected router: Router,
                protected route: ActivatedRoute) {
        super(linkService, router);
    }

    ngOnInit() {
        this.getCreativeIdFromParameter();
        this.getLinkDetails(this.creativeId);
    }

    getCreativeIdFromParameter() {
        this.route.params.subscribe(params => {
            this.creativeId = params.creativeId;
        });
    }

    getLinkDetails(creativeId: number) {
        const siteId = this.siteService.getCurrentSiteId();
        this.linkService.getLinkDetails(creativeId, siteId).subscribe((link) => {
            this.link = link;
            this.name = link.name;
            this.linkUrl = link.linkUrl;
        });
    }

    submitLink() {
        const siteId = this.siteService.getCurrentSiteId();
        const link = new Link(this.creativeId, this.name, this.linkUrl);
        this.linkService.updateLink(siteId, link).subscribe((response) => {
                this.onSendMessage(this.successfulMessage);
                this.router.navigate(['/dashboard/links']);
            },
            error => {
                this.handleError(this.failedMessage);
            });
    }
}
