import { Component } from '@angular/core';
import { BankAccountFormComponent } from '../bank-account-form/bank-account-form.component';
import { BankAccountService} from 'src/app/shared';
import { Router } from '@angular/router';

@Component( {
    templateUrl: '../bank-account-form/bank-account-form.component.html'
})

export class BankAccountEditorComponent extends BankAccountFormComponent{
    constructor(bankAccountService: BankAccountService,
        router: Router) {
        super(bankAccountService, router);
        this.titlePage ="Edit Account";
        this.isPageEdit = true;
        this.isTextCenter = true;
    }

    ngOnInit() {
        super.ngOnInit();
    }
}
