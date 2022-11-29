export class ItemTab {
    label: string;
    itemPath: string;
    isCurrentTab : boolean = false;
    isRequest: boolean
    constructor(label: string, itemPath: string) {
        this.label = label;
        this.itemPath = itemPath;
    }
}