import {PopupConfiguration} from '../../../shared/models/popup';
import {BaseComponent, Link, LinkService, LoaderComponent} from '../../../shared';
import {Router} from '@angular/router';

export class CommonComponent extends BaseComponent {
    successfulMessage = 'Link generated successful';
    failedMessage = 'This product link is not available for generating affiliate link.';
    creativeId: number;
    name: string;
    linkUrl: string;
    link: Link = new Link();
    showLeaveLinkPopup = false;
    leaveLinkPopupConfiguration = new PopupConfiguration();
    errorMessage = '';

    constructor(protected linkService: LinkService,
                protected router: Router) {
        super();
    }

    handleError(errorMessage: string = ''): void {
        this.errorMessage = errorMessage;
    }

    leave() {
        if (this.isChangedText()) {
            this.setLeaveLinkPopup();
        } else {
            this.router.navigate(['/dashboard/links']);
            this.onSendMessage('');
        }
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
            this.router.navigate(['/dashboard/links']);
            this.onSendMessage('');
        } else {
            this.showLeaveLinkPopup = false;
        }
    }

    onSendMessage(message) {
        this.linkService.setMessage(message);
    }

    closeErrorMessage() {
        this.errorMessage = '';
    }

    isChangedText(): boolean {
        return this.name !== this.link.name || this.linkUrl !== this.link.linkUrl;
    }

    showLoader() {
        LoaderComponent.show();
    }

    hideLoader() {
        LoaderComponent.hide();
    }
}
