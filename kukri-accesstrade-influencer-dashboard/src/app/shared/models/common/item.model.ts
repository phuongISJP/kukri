export class Item<T>{
    value: T;
    name: string;
    checked: boolean;
    isDisable: boolean;

    constructor( name?: string, value?: T, checked?: boolean ) {
        this.name = name;
        this.value = value;
        this.checked = checked;
    }
}