import { PublisherAccountService, SiteService } from "../../shared/services";
import { accountTypes, leadGenerations, siteTypes, traffics } from '../../shared/constants';
import { CorporateAccount, IndividualAccount, ItemGroup, Site } from "../../shared/models";
import { Router } from '@angular/router';

export class BaseQuickQuestionsComponent {
    isLoading: boolean;
    isFailed: boolean;

    individual: IndividualAccount;
    corporate: CorporateAccount;

    site: Site;
    selectedType: ItemGroup = siteTypes[0];
    selectedTraffic: ItemGroup = traffics[0];
    selectedLeadGeneration: ItemGroup = leadGenerations[0];

    constructor( protected publisherAccountService: PublisherAccountService, protected router: Router,
            protected siteService: SiteService ) {
    }

    getPublisherDetails() {
        this.isLoading = true;
        this.publisherAccountService.getAccount().subscribe(
            account => {
                const accountType: string = account.accountType;
                if ( accountTypes.INDIVIDUAL === accountTypes[accountType]
                    || accountTypes.OVERSEAS_INDIVIDUAL === accountTypes[accountType]
                    || accountTypes.INFLUENCER === accountTypes[accountType]) {
                    this.individual = account;
                } else {
                    this.corporate = account;
                }
                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    getSiteDetails() {
        this.isLoading = true;
        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                if ( sites.length > 0) {
                    const siteId = sites[0].id;
                    this.siteService.getSite( sites[0].id ).subscribe(
                        ( site: Site ) => {
                            this.site = site;
                            this.site.id = siteId;
                            this.selectedType = siteTypes.find( type => type.name == this.site.type );
                            this.selectedTraffic = traffics.find( traffic => traffic.name == this.site.traffic );
                            this.selectedLeadGeneration = leadGenerations.find( leadGeneration => leadGeneration.name == this.site.leadGeneration );
                            this.isFailed = false;
                            this.isLoading = false;
                        }
                    );
                } else {
                    this.isFailed = false;
                    this.isLoading = false;
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    updateSite( nextPage: string ) {
        this.isLoading = true;
        this.siteService.createSite( this.site ).subscribe(
            ( updateSite: Site ) => {
                if ( updateSite && updateSite.id > 0 ) {
                    this.router.navigate( [nextPage] );
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}