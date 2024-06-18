import { Component, OnInit, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import {
    BaseComponent,
    chatWidgetScriptId,
    countryCodes,
    localStorageName,
    LocalStorageService,
    OnboardingQuestionProgresses,
    PublisherAccountService,
    Site,
    SiteService,
    siteStatus
} from '../shared';

@Component({
    selector: 'app-dashboard',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends BaseComponent implements OnInit {
    isCurrentSiteLoaded: boolean = false;

    constructor(private siteService: SiteService,
                private publisherAccountService: PublisherAccountService,
                private router: Router,
                private localStorageService: LocalStorageService,
                private renderer2: Renderer2
    ) {
        super();
    }

    ngOnInit() {
        this.checkOnboardingQuestionProgress();
        this.insertChatWidget();
        
    }

    checkOnboardingQuestionProgress() {
        this.showLoader();
        forkJoin([
            this.siteService.listSites(),
            this.publisherAccountService.getOnboardingQuestionProgress()
        ]).subscribe(
            ([sites, onboardingQuestionProgress]) => {
                const approvedSite: Site = sites.find(site => site.status == siteStatus.approved);
                this.isCurrentSiteLoaded = true;
                if (this.localStorageService.getBooleanItem(localStorageName.isSingleSignOn)) {
                    onboardingQuestionProgress = OnboardingQuestionProgresses.FINISH;
                } else {
                    this.saveSingleSignOn();
                }
                switch (onboardingQuestionProgress) {
                    case OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT: {
                        if (approvedSite) {
                            this.router.navigate(['/dashboard/onboarding-question/first-question/edit-account', approvedSite.id]);
                        } else {
                            this.router.navigate(['/dashboard/onboarding-question/first-question/add-account']);
                        }
                        break;
                    }
                    case OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE: {
                        this.router.navigate(['/dashboard/onboarding-question/second-question']);
                        break;
                    }
                    case OnboardingQuestionProgresses.CONTACT_INFO: {
                        this.router.navigate(['/dashboard/onboarding-question/third-question']);
                        break;
                    }
                    default: {
                        this.setCurrentSite(approvedSite, sites);
                        break;
                    }
                }
                this.hideLoader();
            });
    }

    setCurrentSite(approvedSite: Site, sites: Site[]) {
        const currentSiteId = this.siteService.getCurrentSiteId();
        if (!currentSiteId || sites.every(site => site.id !== Number(currentSiteId))) {
            this.siteService.setCurrentSiteId(approvedSite?.id || null);
        }
    }

    saveSingleSignOn() {
        this.localStorageService.setBooleanItem(localStorageName.isSingleSignOn, false);
    }

    insertChatWidget() {
        const countryCode = this.localStorageService.getStringItem(localStorageName.countryCode);
        if (countryCode === countryCodes.indonesia) {
            const s = document.createElement('script');
            const scriptId = chatWidgetScriptId;
            s.src = 'https://cdn.bitrix24.com/b11459819/crm/site_button/loader_6_1dpk8s.js' + '?' + (Date.now() / 60000 | 0);
            s.async = true;
            s.id = scriptId;
            const oldScript = document.getElementById(scriptId);
            if (!oldScript) {
                this.renderer2.appendChild(document.body, s);
            }
        }
    }
}
