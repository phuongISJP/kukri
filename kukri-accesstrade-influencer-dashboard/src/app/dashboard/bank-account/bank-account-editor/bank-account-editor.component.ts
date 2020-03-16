import { Component } from '@angular/core';
import { BankAccount, Item } from '../../../shared/models';
import { bankAccountTypes } from '../../../shared/constants';
import { slideInOutAnimation } from '../../../shared/animations/index';
import { Location } from '@angular/common';

@Component( {
    templateUrl: 'bank-account-editor.component.html',
    styleUrls: ['./bank-account-editor.component.css', '../bank-account.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '', }
})

export class BankAccountEditorComponent {
    bankAccount: BankAccount = new BankAccount();
    bankSelector: Item<string>[] = [new Item( 'Bank 1', 'Linkin 1' ),
                                    new Item( 'Bank 2', 'Linkin 2' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' ),
                                    new Item( 'Bank 3', 'Linkin 3' )];
    selectedBank: Item<string> = new Item<string>();
    bankAccountTypeSelector: Item<number>[] = bankAccountTypes;
    selectedBankAccountType: Item<string> = new Item<string>();
    isSelectedBankAccount: boolean = true;
    isSelectedBankAccountType: boolean = true;

    constructor(private location: Location) { }

    onBankChanged( selectedBank: Item<string> ) {
        this.selectedBank = selectedBank;
        this.isSelectedBankAccount = false
    }

    onBankAccountTypeChanged( selectedBankAccountType: Item<string> ) {
        this.selectedBankAccountType = selectedBankAccountType;
        this.isSelectedBankAccountType = false;
    }

    public back() {
        this.location.back();
    }
}
