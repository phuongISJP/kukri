export class Currency {

    public constructor( code?: string, name?: string ) {
        this.code = code;
        this.name = name;
    }

    public code: string;
    public name: string;
}