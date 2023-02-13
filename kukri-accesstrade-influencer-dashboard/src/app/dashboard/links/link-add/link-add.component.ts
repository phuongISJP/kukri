import {Component} from '@angular/core';
import {LinkCreationRequest, LinkService, SiteService} from '../../../shared';
import {Router} from '@angular/router';
import {CommonComponent} from '../common/common.component';

@Component({
    templateUrl: '../common/common.component.html',
    styleUrls: ['../link.component.scss']
})
export class LinkAddComponent extends CommonComponent {
    titlePage = 'Generate Link';
    submitButton = 'Generate';
    successfulMessage = 'Link generated successful';

    constructor(protected linkService: LinkService,
                protected siteService: SiteService,
                protected router: Router) {
        super(linkService, router);
    }

    submitLink() {
        const siteId = this.siteService.getCurrentSiteId();
        this.showLoader();
        const link = new LinkCreationRequest(this.name, this.linkUrl);
        this.linkService.addLink(siteId, link).subscribe(next => {
                this.onSendMessage(this.successfulMessage);
                this.hideLoader();
                this.router.navigate(['/dashboard/links']);
            },
            error => {
                this.hideLoader();
                this.handleError(this.failedMessage);
            });
    }
}
