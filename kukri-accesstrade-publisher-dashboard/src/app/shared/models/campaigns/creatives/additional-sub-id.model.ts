export class AdditionalSubId {
    public label: string = '';
    public uiLabel: string = '';
    public placeHolder: string = '';
    public value: string = '';

    constructor(name: string, uiLabel: string, placeHolder: string) {
        this.label = name;
        this.uiLabel = uiLabel;
        this.placeHolder = placeHolder;
    }
}
