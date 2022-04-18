import { Component } from '@angular/core';

@Component( {
    templateUrl: 'new-bank-account.component.html'
})

export class NewBankAccountComponent{
    href: string;
    constructor() { 
        this.href = '/dashboard/account';
    }

    ngOnInit() {
    }
}
