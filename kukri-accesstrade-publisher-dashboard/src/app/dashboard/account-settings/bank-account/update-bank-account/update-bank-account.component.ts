import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BankAccount, ItemGroup, Item } from '../../../../shared/models';
import { BankAccountService } from '../../../../shared/services';
import { bankAccountTypes } from '../../../../shared/constants';
import { ImageFileModel } from '../../../../shared/models/common/image-file.model';
import { env } from '../../../../../environments/environment';

@Component( {
    templateUrl: 'update-bank-account.component.html'
})

export class UpdateBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();
    
    banks4Selector: ItemGroup[] = [];
    hasBankChildren: boolean = false;
    selectedBank: ItemGroup = new ItemGroup();
    
    bankAccountTypes4Selector: ItemGroup[] = bankAccountTypes;
    hasBankAccountTyeChildren: boolean = false;
    selectedBankAccountType: ItemGroup = new ItemGroup();
    bankPassbookImage: ImageFileModel = new ImageFileModel;
    env = env;
    
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private router: Router, private bankAccountService: BankAccountService ) { }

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

        this.bankAccount.bankId = Number(this.selectedBank.value);
        this.bankAccount.accountType = this.selectedBankAccountType.name;

        this.bankAccountService.updateBankAccount( this.createAccountFormData() ).subscribe(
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
    private createAccountFormData(): FormData {
        let formData: FormData = new FormData();
        formData.append( '_content', JSON.stringify( this.bankAccount ) );
        formData.append( '_content_type', 'application/json' );
        if (this.bankPassbookImage.fileDetail != undefined){
            formData.append("bankPassbookImage", this.bankPassbookImage.fileDetail, this.bankPassbookImage.fileDetail.name);
        }
        return formData;
    }

    uploadImage( event, imageFile: ImageFileModel) {
        if (event.target.files && event.target.files[0]) {
            let reader = new FileReader();
            imageFile.imageEncodedData = event.target.result;
            imageFile.fileDetail = event.target.files[0];
            reader.onload = (event: FileReaderEvent) => {
                imageFile.imageEncodedData = event.target.result;
            };
            reader.readAsDataURL(event.target.files[0]);
        }
    }

}

interface FileReaderEventTarget extends EventTarget {
    result:string
}

interface FileReaderEvent extends Event {
    target: FileReaderEventTarget;
    getMessage():string;
}