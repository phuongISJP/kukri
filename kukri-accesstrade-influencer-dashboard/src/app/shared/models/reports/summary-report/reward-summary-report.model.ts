export class RewardSummaryReport {
    public pending: number;
    public approved: number;

    constructor( pending: number = 0, approved: number = 0 ) {
        this.pending = pending;
        this.approved = approved;
    }   
}