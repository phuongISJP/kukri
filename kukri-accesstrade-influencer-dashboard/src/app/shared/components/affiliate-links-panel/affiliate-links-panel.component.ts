import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {QuickLink, TextLink} from '../../models';
import {CreativeService, LocalizationService} from '../../services';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {ToastrService} from 'ngx-toastr';
import {LoaderComponent} from '../loader/loader.component';

@Component({
    selector: 'affiliate-links-panel',
    templateUrl: './affiliate-links-panel.component.html',
    styleUrls: ['./affiliate-links-panel.component.scss']
})
export class AffiliateLinksPanelComponent implements OnInit {
    @Input() siteId: string = '';
    @Input() campaignId: string = '';

    @Output() onClose = new EventEmitter<boolean>();

    quickLink: QuickLink;
    textLinks: TextLink[];
    isFailed: boolean = false;
    isLoading: boolean = false;
    copiedLink: string;
    ALERT_SUCCESSES_CLASS: string = 'alert-success';
    ALERT_FAILED_CLASS: string = 'alert-danger';
    toastConfig = {
        maxOpened: 1,
        positionClass: 'toast-bottom-center',
        autoDismiss: true,
        timeOut: 500,
        preventDuplicates: true,
    }
    errorContent : string = '';

    constructor(
        private creativeService: CreativeService,
        private localizationService: LocalizationService,
        private toasty: ToastrService,
    ) {
    }

    ngOnInit() {
        this.showLoader();
        forkJoin([this.creativeService.getQuickLink(+this.siteId, +this.campaignId), this.creativeService.listTextLinks(+this.siteId, +this.campaignId)]).subscribe(([quickLink, textLinks]) => {
                this.quickLink = quickLink;
                this.textLinks = textLinks;
                this.hideLoader();
            },
            (error) => {
                let errorMsg = this.localizationService.localize('loadingAffiliateLinksFailed');
                this.isFailed = true;
                this.toasty.error(errorMsg, '', {
                    ...this.toastConfig,
                    timeOut: 3000,
                    toastClass: this.ALERT_FAILED_CLASS
                });
                this.errorContent = this.localizationService.localize('No Affiliate Links Available');
                this.hideLoader();
            });
    }

    showCopiedSuccessAlert() {
        const message = this.localizationService.localize('copyLinkSuccess');
        this.toasty.success(message, '', {
            ...this.toastConfig,
            toastClass: this.ALERT_SUCCESSES_CLASS
        });
    }

    showCopiedFailedAlert() {
        const message = this.localizationService.localize('copyLinkFailed');
        this.toasty.error(message, '', {
            ...this.toastConfig,
            toastClass: this.ALERT_FAILED_CLASS
        });
    }

    onCopy(isCopied: boolean, copiedLink: string) {
        if (isCopied) {
            this.copiedLink = copiedLink;
            this.showCopiedSuccessAlert();
        } else {
            this.showCopiedFailedAlert();
        }
    }

    closePanel(event: Event) {
        event.stopPropagation();
        this.onClose.emit(false);
    }

    showLoader() {
        LoaderComponent.show();
    }

    hideLoader() {
        LoaderComponent.hide();
    }
}
