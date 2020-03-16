export class Item {
    value: number | string | boolean;
    name: string;

    constructor( name?: string, value?: number | string | boolean ) {
        this.name = name;
        this.value = value;
    }
}