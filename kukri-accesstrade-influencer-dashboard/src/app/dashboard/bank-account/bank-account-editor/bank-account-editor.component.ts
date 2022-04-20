import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { BankAccountFormComponent } from '../bank-account-form/bank-account-form.component';
import { BankAccountService} from 'src/app/shared';
import { Router } from '@angular/router';

@Component( {
    templateUrl: '../bank-account-form/bank-account-form.component.html'
})

export class BankAccountEditorComponent extends BankAccountFormComponent{
    constructor(location: Location, bankAccountService: BankAccountService,
        router: Router) {
        super(location, bankAccountService, router);
        this.titlePage ="Edit Account";
        this.isPageEdit = true;
        this.isTextCenter = true;
    }

    ngOnInit() {
        super.ngOnInit();
    }
}
