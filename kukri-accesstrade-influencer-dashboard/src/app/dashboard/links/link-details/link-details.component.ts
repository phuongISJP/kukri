import {Component, Input, OnInit} from '@angular/core';
import {LinkAddComponent} from '../link-add/link-add.component';
import {LinkService} from '../../../shared';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
    templateUrl: '../link-add/link-add.component.html',
    styleUrls: ['../link.component.scss']
})
export class LinkDetailsComponent extends LinkAddComponent implements OnInit {

    @Input() submitButton = 'Update';

    constructor(protected linkService: LinkService,
                protected router: Router,
                protected route: ActivatedRoute) {
        super(linkService, router);
        this.titlePage = 'Edit Link';
        this.isUpdate = true;
    }

    ngOnInit() {
        this.getCreativeIdFromPathParam();
        this.getLinkDetails(this.creativeId);
    }

    getCreativeIdFromPathParam() {
        this.route.params.subscribe(params => {
            this.creativeId = params.creativeId;
        });
    }

    getLinkDetails(creativeId: number) {
        const siteId = this.linkService.getCurrentSiteId();
        this.linkService.getLinkDetails(creativeId, siteId).subscribe((link) => {
            this.link = link;
            this.name = link.name;
            this.linkUrl = link.linkUrl;
        });
    }
}
