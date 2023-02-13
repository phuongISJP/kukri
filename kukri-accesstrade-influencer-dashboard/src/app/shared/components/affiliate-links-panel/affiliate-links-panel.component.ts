import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {QuickLink, TextLink} from '../../models';
import {CreativeService, LocalizationService} from '../../services';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {ToastrService} from 'ngx-toastr';
import {LoaderComponent} from '../loader/loader.component';
import { BaseComponent } from '../base.component';

@Component({
    selector: 'affiliate-links-panel',
    templateUrl: './affiliate-links-panel.component.html',
    styleUrls: ['./affiliate-links-panel.component.scss']
})
export class AffiliateLinksPanelComponent extends BaseComponent implements OnInit {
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
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.creativeService.getQuickLink(+this.siteId, +this.campaignId).subscribe((quickLink) => {
            this.quickLink = quickLink;
            this.getTextLinks();
        }, (error) => {
            this.getTextLinks();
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

    getTextLinks(){
        this.creativeService.listTextLinks(+this.siteId, +this.campaignId).subscribe((textLinks)=>{
            this.textLinks = textLinks;
                this.hideLoader();
        },
        (error) => {
            this.isFailed = true;
            this.errorContent = this.localizationService.localize('loadingAffiliateLinksFailed');
            this.hideLoader();
        });
    }
}
