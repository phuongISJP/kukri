export class FieldMappingSettingItem {
    public conversionField: string;
    public fieldName: string;
    public splitValues: boolean = false;
    public separator: string;
    public targetIndex: number;

    public constructor( conversionField: string = "", fieldName: string = "", splitValues: boolean = false, separator: string = "", targetIndex: number = null ) {
        this.conversionField = conversionField;
        this.fieldName = fieldName;
        this.splitValues = splitValues;
        this.separator = separator;
        this.targetIndex = targetIndex;
    }
}