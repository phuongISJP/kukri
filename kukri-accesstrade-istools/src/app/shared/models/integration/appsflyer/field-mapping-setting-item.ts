export class CampaignConversionFieldMappingItem {

    value: string;
    isSplit: boolean;
    separator: string;
    targetIndex: number;
    length: number;

    constructor( value: string = '', isSplit: boolean = false, separator: string = null, targetIndex: number = null, length: number = null ) {

        this.value = value;
        this.isSplit = isSplit;
        this.separator = separator;
        this.targetIndex = targetIndex;
        this.length = length;
    }
}

