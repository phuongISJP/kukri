export class Payment {

    public paidAmount: number;
    public status: string;
    public rewardApprovedMonth: string;

    constructor( paidAmount: number, status: string, rewardApprovedMonth: string ) {
        this.paidAmount = paidAmount;
        this.status = status;
        this.rewardApprovedMonth = rewardApprovedMonth;
    }
}