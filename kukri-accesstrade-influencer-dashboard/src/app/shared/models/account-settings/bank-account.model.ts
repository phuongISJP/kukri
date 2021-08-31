export class BankAccount {

     public bankId: number;
     public bankName: string;
     public branchName: string;
     public accountNumber: string;
     public accountHolderName: string;
     public accountType: string;
     public bankPassbookImageName : string;
     public accountEmail : string;
     public zipCode: string;
     public address: string;

     constructor( bankId?: number, bankName?: string, branchName?: string, accountNumber?: string,
         accountHolderName?: string, accountType?: string, bankPassbookImageName?: string, accountEmail?: string, zipCode?: string, ifsc?: string, address?: string ) {
         this.bankId = bankId;
         this.bankName = bankName;
         this.branchName = branchName;
         this.accountNumber = accountNumber;
         this.accountHolderName = accountHolderName;
         this.accountType = accountType;
         this.bankPassbookImageName = bankPassbookImageName;
         this.accountEmail = accountEmail;
         this.zipCode = zipCode;
         this.address = address;
     }
}