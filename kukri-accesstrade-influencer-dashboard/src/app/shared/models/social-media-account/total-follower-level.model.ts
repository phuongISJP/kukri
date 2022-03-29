export class TotalFollowerLevel{
    public rank: string;
    public level: string;
    public checked: boolean;
    constructor(level: string, rank: string, checked?: boolean) {
        this.level = level;
        this.rank = rank;
        this.checked = checked;
     }
}