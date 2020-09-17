export class Country {

    public constructor( code: string, name: string ) {
        this.code = code;
        this.name = name;
    }

    public code: string;
    public name: string;
    public zoneId: string;
}