import { Component } from '@angular/core';
import { BankAccount, IndividualAccount, Site } from '../../../shared/models';
import { BankAccountService, PublisherAccountService, SiteService } from '../../../shared/services';
import { BaseComponent } from '../../../shared/components'

@Component( {
    templateUrl: 'bank-account-info.component.html',
    styleUrls: ['./bank-account-info.component.css', '../bank-account.component.css'],
    providers: [ BankAccountService, PublisherAccountService,SiteService ]
})

export class BankAccountInfoComponent extends BaseComponent{
    bankAccount: BankAccount;
    isUserBadge: boolean = true;
    individual: IndividualAccount;
    accountType: string;
    isIndividual: boolean;
    site: Site;
    constructor( private  bankAccountService: BankAccountService,
                 private publisherAccountService: PublisherAccountService,
                 private siteService: SiteService) { 
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.publisherAccountService.getAccount().subscribe(
            account => {
                this.individual = account;
                this.bankAccountService.getBankAccount().subscribe( (bankAccount: BankAccount) => {
                   this.bankAccount = bankAccount; 
                   const siteId = parseInt(localStorage.getItem('currentSiteId'));
                   this.siteService.getSite(siteId).subscribe( (site: Site) => {
                       this.site = site;
                       this.hideLoader();
                   });
                });
            },
            error => {
                this.hideLoader();
            }
        );
    }
}