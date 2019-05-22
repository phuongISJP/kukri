export class FieldMappingSettingItem {

    private value: string;
    private isSplit: boolean;
    private separator: string;
    private targetIndex: number;

    constructor( value: string = '', isSplit: boolean = false, separator: string = null, targetIndex: number = null ) {

        this.value = value;
        this.isSplit = isSplit;
        this.separator = separator;
        this.targetIndex = targetIndex;
    }
}

