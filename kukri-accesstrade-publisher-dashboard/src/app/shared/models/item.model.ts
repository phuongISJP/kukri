export class Item {
    value: number;
    name: string;

    constructor( name?: string, value?: number ) {
        this.name = name;
        this.value = value;
    }
}

export class ItemGroup {
    value: number;
    name: string;
    items: Item[];

    constructor( name?: string, value?: number ) {
        this.name = name;
        this.value = value;
    }
}
