import {Component, Input, OnInit} from '@angular/core';
import {PopupConfiguration} from '../../../shared/models/popup';
import {BaseComponent, Link, LinkCreationRequest, LinkService} from '../../../shared';
import {Router} from '@angular/router';

@Component({
    templateUrl: './link-add.component.html',
    styleUrls: ['../link.component.scss']
})
export class LinkAddComponent extends BaseComponent implements OnInit {
    titlePage = 'Generate Link';
    successfulMessage = 'Link generated successful';
    failedMessage = 'This product link is not available for generating affiliate link.';
    creativeId: number;
    productLinkName: string;
    productLinkUrl: string;
    link: Link;
    showLeaveLinkPopup = false;
    leaveLinkPopupConfiguration = new PopupConfiguration();
    errorMessage = '';
    isShowMessage = false;
    showMessageDuration: number = 5 * 1000;
    @Input() isUpdate = false;
    @Input() submitButton = 'Generate';

    constructor(protected linkService: LinkService,
                protected router: Router) {
        super();
    }

    ngOnInit() {
    }

    submitLinkForm() {
        const siteId = this.linkService.getCurrentSiteId();
        if (this.isUpdate) {
            const link = new Link(this.creativeId, this.productLinkName, this.productLinkUrl);
            this.updateLinkForm(siteId, link);
        } else {
            this.showLoader();
            const link = new LinkCreationRequest(this.productLinkName, this.productLinkUrl);
            this.linkService.addLink(siteId, link).subscribe( next => {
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

    updateLinkForm(siteId, link) {
        this.linkService.updateLink(siteId, link).subscribe((response) => {
                this.onSendMessage(this.successfulMessage);
                this.router.navigate(['/dashboard/links']);
            },
            error => {
                this.handleError(this.failedMessage);
            });
    }

    handleError(errorMessage: string = ''): void {
        this.errorMessage = errorMessage;
        this.showErrorMessage();
    }

    leave() {
        this.setLeaveLinkPopup();
    }

    private setLeaveLinkPopup() {
        this.showLeaveLinkPopup = true;
        this.leaveLinkPopupConfiguration.title = 'Are you sure you want to leave this page?';
        this.leaveLinkPopupConfiguration.message = 'Data you have entered may not be saved';
        this.leaveLinkPopupConfiguration.actionConfirmationButtonName = 'Leave';
        this.leaveLinkPopupConfiguration.actionCancellationButtonName = 'Cancel';
        this.leaveLinkPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        this.leaveLinkPopupConfiguration.isActionConfirmationButtonLeft = false;
    }

    confirmLeaving(isLeavingConfirmed: boolean) {
        if (isLeavingConfirmed) {
            window.location.href = '/#/dashboard/links';
            this.onSendMessage('');
        } else {
            this.cancelLeaving();
        }
    }

    cancelLeaving() {
        this.showLeaveLinkPopup = false;
    }

    onSendMessage(message) {
        this.linkService.setMessage(message);
    }

    showErrorMessage() {
        this.isShowMessage = true;
    }

    closeErrorMessage() {
        this.isShowMessage = false;
    }

    isChangedTextInfo(): boolean {
        return this.productLinkName !== this.link.productLinkName || this.productLinkUrl !== this.link.productLinkUrl;
    }
}
