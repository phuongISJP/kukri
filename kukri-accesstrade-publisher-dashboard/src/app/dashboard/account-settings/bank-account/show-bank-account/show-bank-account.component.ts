import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BankAccount } from '../../../../shared/models';
import { BankAccountService } from '../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';
import { env } from '../../../../../environments/environment';

@Component( {
    templateUrl: 'show-bank-account.component.html'
})

export class ShowBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();
    isLoading: boolean = false;
    isFailed: boolean = false;
    env = env;

    constructor( private route: ActivatedRoute, private bankAccountService: BankAccountService, private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            this.bankAccountService.getBankAccount().subscribe(
                (bankAccount: BankAccount) => { 
                    this.bankAccount = bankAccount;
                    this.isLoading = false; 
                },
                error => { this.isFailed = true; this.isLoading = false; }
            );
        });
    }
}