
export class UpsertValidatingCampaignClosure {
    public id: number;
    public note: string;
    public closedTo: string;
    constructor(id: number, note: string, closedTo: string) {
        this.id = id;
        this.note = note;
        this.closedTo = closedTo;
    };
}