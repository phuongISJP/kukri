export class AdditionalSubId {
    public label: string = '';
    public subLabel: string = '';
    public placeHolder: string = '';
    public value: string = '';

    constructor(name: string, subLabel: string, placeHolder: string) {
        this.label = name;
        this.subLabel = subLabel;
        this.placeHolder = placeHolder;
    }
}
