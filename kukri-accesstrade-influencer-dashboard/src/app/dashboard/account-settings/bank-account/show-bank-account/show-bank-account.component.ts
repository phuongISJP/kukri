import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BankAccount } from '../../../../shared/models';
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

    constructor( private route: ActivatedRoute, private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;
    }
}