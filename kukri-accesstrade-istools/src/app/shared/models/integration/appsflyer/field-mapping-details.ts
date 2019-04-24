export class FieldMappingDetails {
    public conversionField: string;
    public fieldName: string;
    public isSplittable: boolean = false;
    public separator: string;
    public targetIndex: number;

    public constructor( conversionField: string = "", fieldName: string = "", isSplittable: boolean = false, separator: string = "", targetIndex: number = null ) {
        this.conversionField = conversionField;
        this.fieldName = fieldName;
        this.isSplittable = isSplittable;
        this.separator = separator;
        this.targetIndex = targetIndex;
    }
}