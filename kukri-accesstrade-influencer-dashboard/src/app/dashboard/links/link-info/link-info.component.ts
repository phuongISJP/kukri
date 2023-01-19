import {Component, OnInit} from '@angular/core';
import {BaseComponent, Link, LinkService, SiteService} from '../../../shared';
import {Router} from '@angular/router';

@Component({
    templateUrl: './link-info.component.html',
    styleUrls: ['../link.component.scss']
})
export class LinkInfoComponent extends BaseComponent implements OnInit {
    titlePage = 'Links';
    page = 'info';
    links: Link[] = [];
    copySuccessfulMessage = 'Link copied successful!';
    successMessage = '';
    isShowMessage = false;
    showMessageDuration = 5000;
    isLoading = false;

    constructor(protected linkService: LinkService,
                protected siteService: SiteService,
                protected router: Router) {
        super();
    }

    ngOnInit() {
        this.findLinks();
        this.getSuccessMessage();
    }

    findLinks() {
        this.showLoader();
        const siteId = this.siteService.getCurrentSiteId();
        this.linkService.listLinks(siteId).subscribe(links => {
                this.links = links;
                this.isLoading = true;
                this.hideLoader();
            },
            error => {
                this.hideLoader();
                this.router.navigate(['/dashboard/404']);
            });
    }

    onCopyInfluencerLink(isCopied: boolean) {
        if (isCopied) {
            this.successMessage = this.copySuccessfulMessage;
            this.showSuccessMessage();
        }
    }

    showSuccessMessage() {
        this.isShowMessage = true;
        this.setTimeOutForShowMessage();
    }

    setTimeOutForShowMessage() {
        setTimeout(() => {
            this.isShowMessage = false;
        }, this.showMessageDuration);
    }

    moveToEditPage(creativeId: number) {
        this.router.navigate(['/dashboard/links/link-details/', creativeId]);
    }

    getSuccessMessage() {
        this.linkService.successMessage$.subscribe((value) => {
            this.successMessage = value;
        });
        if (Object.keys(this.successMessage).length !== 0) {
            this.showSuccessMessage();
        }
    }
}
