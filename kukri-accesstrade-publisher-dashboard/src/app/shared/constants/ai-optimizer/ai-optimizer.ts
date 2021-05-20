export const aiOptimizerMinDate: string = '2021-01-01';
export const periodFrom: number = 30;
export const periodTo: number = 1;
export const decisionTreeMaxFontSize: number = 20;
export const decisionTreeWidth: number = 1450;
export const minutesIncrement: number = 60;
export const sizeWithHeader = 1;
export const sizeWithOneNode = 3;

export module kpiBase {
    export const cvr: string = 'CVR';
    export const aov: string = 'AOV';
    export const epc: string = 'EPC';
    export const approvalRate: string = 'APPROVAL_RATE';
    export const approvedEpc: string = 'APPROVED_EPC';
}

export const kpiTypes = [
    { "name": kpiBase.cvr, "value": 'CVR' },
    { "name": kpiBase.aov, "value": 'AOV' },
    { "name": kpiBase.epc, "value": 'EPC' },
    { "name": kpiBase.approvalRate, "value": 'Approval Rate' },
    { "name": kpiBase.approvedEpc, "value": 'Approved EPC' }
];

export const decisionTreeOptions = {
    wordtree: {
        format: 'explicit '
    },
    maxFontSize: decisionTreeMaxFontSize,
    width: decisionTreeWidth
};