export class Url {

    public url: string;
    public isValidUrl: boolean;

    constructor( url: string, isValidUrl: boolean) {
        this.url = url;
        this.isValidUrl = isValidUrl;
    }
}


export class RulesSetting {

    public urls: Url[];

    constructor(){
    }
}