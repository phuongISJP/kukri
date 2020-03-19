import { Component } from '@angular/core';
import { BankAccount, IndividualAccount, Site } from '../../../shared/models';
import { BankAccountService, PublisherAccountService, SiteService, LocalStorageService } from '../../../shared/services';
import { BaseComponent } from '../../../shared/components'

@Component( {
    templateUrl: 'bank-account-info.component.html',
    styleUrls: ['./bank-account-info.component.css', '../bank-account.component.css'],
    providers: [ BankAccountService, PublisherAccountService,SiteService, LocalStorageService ]
})

export class BankAccountInfoComponent extends BaseComponent{
    bankAccount: BankAccount;
    isUserBadge: boolean = true;
    account: IndividualAccount;
    accountType: string;
    isIndividual: boolean;
    site: Site;
    isBankAccountFullFilled: boolean = false;
    constructor( private bankAccountService: BankAccountService,
                 private publisherAccountService: PublisherAccountService,
                 private siteService: SiteService,
                 private localStorageService: LocalStorageService) { 
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.publisherAccountService.getAccount().subscribe(
            account => {
                this.account = account;
                this.bankAccountService.getBankAccount().subscribe( (bankAccount: BankAccount) => {
                   this.bankAccount = bankAccount; 
                   if (this.bankAccount.bankName
                           && this.bankAccount.branchName
                           && this.bankAccount.accountType
                           && this.bankAccount.accountHolderName
                           && this.bankAccount.accountNumber) {
                       this.isBankAccountFullFilled = true;
                   }
                   const siteId = this.localStorageService.getNumberItem('currentSiteId');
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