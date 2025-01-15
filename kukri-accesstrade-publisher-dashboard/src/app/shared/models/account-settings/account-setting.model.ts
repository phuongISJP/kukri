export class ItemTab {
    label: string;
    itemPath: string;
    isCurrentTab: boolean = false;
    isRequired: boolean;

    constructor( label: string, itemPath: string ) {
        this.label = label;
        this.itemPath = itemPath;
    }
}

export interface AccountChecking {
    isBankAccountValid: boolean;
    isPropertiesValid: boolean;
}
