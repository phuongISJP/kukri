export class BankAccountHistoryConditions {
    constructor(
        public fromDate: string,
        public toDate: string,
    ) {
    }
}

export interface BankAccountHistory {
    publisherId: number;
    operation: string;
    updatedOn: string;
}

export interface BankAccountHistoryDetails {
    bankId: number;
    bankName: string;
    branchName: string;
    accountNumber: string;
    accountHolderName: string;
    accountType: string;
    currency: {
        code: string;
        name: string;
    };
    zipCode: string;
    address: string;
    domesticBankCode: string;
    swiftBicCode: string;
}
