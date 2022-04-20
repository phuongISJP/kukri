import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BankAccountService } from 'src/app/shared';
import { BankAccountFormComponent } from '../bank-account-form/bank-account-form.component';

@Component( {
    templateUrl: '../bank-account-form/bank-account-form.component.html'
})

export class NewBankAccountComponent extends BankAccountFormComponent{
    href: string;
    constructor(location: Location, bankAccountService: BankAccountService,
        router: Router) { 
        super(location, bankAccountService, router);
        this.href = '/dashboard/account';
        this.titlePage ="Bank Account";
        this.isPageEdit = false;
    }

    ngOnInit() {
        super.ngOnInit();
    }
}
