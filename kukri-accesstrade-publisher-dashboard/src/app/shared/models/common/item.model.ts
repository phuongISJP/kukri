export class Item {
    value: number | string;
    name: string;
    checked: boolean;

    constructor( name?: string, value?: number | string, checked?: boolean ) {
        this.name = name;
        this.value = value;
        this.checked = checked;
    }
}