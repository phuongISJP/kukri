export class AdditionalSubId {
    public label: string = '';
    public placeHolder: string = '';
    public value: string = '';

    constructor(name: string, placeHolder: string, value: string) {
        this.label = name;
        this.placeHolder = placeHolder;
        this.value = value;
     }
}