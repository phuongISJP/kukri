export class SortItem {
    public key: string;
    public order: string;
    public label: string;

    constructor( key: string, order: string, label: string ) {
        this.key = key;
        this.order = order;
        this.label = label;
    }
}