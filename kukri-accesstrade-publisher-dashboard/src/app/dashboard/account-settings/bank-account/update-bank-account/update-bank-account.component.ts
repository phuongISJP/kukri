import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { BankAccount, ItemGroup, Item } from '../../../../shared/models';
import { BankAccountService } from '../../../../shared/services';
import { bankAccountTypes, hasBankChildren, hasBankAccountTypeChildren } from '../../../../shared/constants';

@Component( {
    templateUrl: 'update-bank-account.component.html'
})

export class UpdateBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();
    
    banks4Selector: ItemGroup[] = [];
    hasBankChildren: boolean = hasBankChildren;
    selectedBank: ItemGroup = new ItemGroup();
    
    bankAccountTypes4Selector: ItemGroup[] = bankAccountTypes;
    hasBankAccountTyeChildren: boolean = hasBankAccountTypeChildren;
    selectedBankAccountType: ItemGroup = new ItemGroup();
    
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private router: Router, private route: ActivatedRoute, private bankAccountService: BankAccountService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.bankAccountService.getBankAccount()
            .flatMap(( bankAccount: BankAccount ) => {
                this.bankAccount = bankAccount;
                return this.bankAccountService.listBank();
            })
            .subscribe(( banks: Item[] ) => {
                
                for (let bank of banks) {
                    let bank4Selector = new ItemGroup(bank.name, bank.value);
                    this.banks4Selector.push(bank4Selector);
                    
                    if (this.bankAccount.bankId == bank4Selector.value) {
                        this.selectedBank = bank4Selector;
                    }
                }
                
                for (let bankAccountType4Selector of this.bankAccountTypes4Selector) {
                    if (this.bankAccount.accountType == bankAccountType4Selector.name) {
                        this.selectedBankAccountType = bankAccountType4Selector;
                    }
                }
                
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }
    
    onBankChanged(selectedBank: ItemGroup) {
        this.selectedBank = selectedBank;
    }
    
    onBankAccountTypeChanged(selectedBankAccountType: ItemGroup) {
        this.selectedBankAccountType = selectedBankAccountType;
    }
    
    update() {
        this.isLoading = true;
        this.isFailed = false;
        
        this.bankAccount.bankId = this.selectedBank.value;
        this.bankAccount.accountType = this.selectedBankAccountType.name;

        this.bankAccountService.updateBankAccount( this.bankAccount ).subscribe(
            ( isBankAccountUpdated: boolean ) => {
                if (isBankAccountUpdated) {
                    this.router.navigate(['/dashboard/account-settings/bank-account/show']);
                } else {
                    this.isFailed = true; 
                    this.isLoading = false;
                }
            },
            error => { 
                this.isFailed = true; 
                this.isLoading = false; 
            }
        );
    }
}