export class Item<T> {
    value: T;
    name: string;

    constructor( name?: string, value?: T ) {
        this.name = name;
        this.value = value;
    }
}