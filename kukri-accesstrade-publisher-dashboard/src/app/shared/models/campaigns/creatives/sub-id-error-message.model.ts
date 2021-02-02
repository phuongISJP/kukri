export class SubIdErrorMessage {
    public tabName: string = '';
    public label: string = '';
    public message: string = '';
    constructor(tabName: string, label: string, message: string) {
        this.tabName = tabName;
        this.label = label;
        this.message = message;
    }
}