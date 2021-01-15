export const aiOptimizerMinDate: string = '2021-01-01';
export const periodFrom: number = 31;
export const periodTo: number = 1;
export const maxFontSizeWordTree: number = 25;
export const widthWordTree: number = 1250;
export const minutesIncrement: number = 60;

export module kpiBase {
    export const cvr: string = 'CVR';
    export const transactionAmount: string = 'TRANSACTION_AMOUNT';
    export const epc: string = 'EPC';
    export const approvalRate: string = 'APPROVAL_RATE';
    export const approvedEpc: string = 'APPROVED_EPC';
}

export const kpiTypes = [
    { "name": kpiBase.cvr, "value": 'CVR' },
    { "name": kpiBase.transactionAmount, "value": 'Transaction Amount' },
    { "name": kpiBase.epc, "value": 'EPC' },
    { "name": kpiBase.approvalRate, "value": 'Approval Rate' },
    { "name": kpiBase.approvedEpc, "value": 'Approved EPC' }
];
