import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BankAccount } from '../../../../shared/models';
import { BankAccountService } from '../../../../shared/services';

@Component( {
    templateUrl: 'update-bank-account.component.html'
})

export class UpdateBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private route: ActivatedRoute, private bankAccountService: BankAccountService ) { }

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