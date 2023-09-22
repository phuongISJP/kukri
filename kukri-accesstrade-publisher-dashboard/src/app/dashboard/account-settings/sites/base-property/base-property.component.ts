import {Component, OnInit} from '@angular/core';
import {
    ItemTab,
    PropertyStatus,
    PropertyTabIndexes,
    PropertyTabNames,
    PropertyTabPaths,
    PropertyTabs,
    Site,
    SiteService
} from '../../../../shared';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
    templateUrl: 'base-property.component.html',
    styleUrls: ['base-property.component.scss', '../../account-settings.component.scss']
})
export class BasePropertyComponent implements OnInit {

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private siteService: SiteService,
    ) {
    }

    propertyTabs = PropertyTabs;
    siteId: number;
    siteDetails: Site;
    isLoading = false;
    isFailed = false;

    protected readonly PropertyStatus = PropertyStatus;

    ngOnInit(): void {
        const currentUrl = this.router.url;
        const siteId = currentUrl.split('/').pop();
        this.siteId = Number(siteId);
        this.siteService.getSite(this.siteId).subscribe({
            next: (site: Site) => {
                this.isLoading = false;
                this.siteDetails = site;
                this.siteService.siteDetails.next(site);
            },
            error: (error) => {
                this.isFailed = true;
                this.isLoading = false;
            }
        });
        this.route.url.subscribe({
            next: (url) => {
                this.setCurrentTab(this.router.url);
            }
        });
    }

    navigateTo(tab: ItemTab) {
        const label = tab.label;
        switch (label) {
            case PropertyTabNames.details:
                this.router.navigate([PropertyTabPaths.details, this.siteId], {relativeTo: this.route});
                break;
            case PropertyTabNames.trackingUrl:
                this.router.navigate([PropertyTabPaths.showSubId, this.siteId], {relativeTo: this.route});
                break;
            case PropertyTabNames.postback:
                this.router.navigate([PropertyTabPaths.showPostback, this.siteId], {relativeTo: this.route});
                break;
            default:
                this.router.navigate([PropertyTabPaths.details, this.siteId], {relativeTo: this.route});
        }
    }

    setCurrentTab(currentUrl: string): void {
        const propertyDetailsKeywords = ['property/details', 'property/edit'];
        const propertySubIdKeyword = 'tracking-url';
        const propertyPostbackKeyword = 'postback';

        this.propertyTabs[PropertyTabIndexes.details].isCurrentTab = propertyDetailsKeywords.some(keyword => currentUrl.includes(keyword));
        this.propertyTabs[PropertyTabIndexes.subId].isCurrentTab = currentUrl.includes(propertySubIdKeyword);
        this.propertyTabs[PropertyTabIndexes.postback].isCurrentTab = currentUrl.includes(propertyPostbackKeyword);
    }

    goBack() {
        this.router.navigate([PropertyTabPaths.list], {relativeTo: this.route}).then();
    }
}
