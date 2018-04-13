export class PostbackParameter {
    public value: string = '';
    public name: string = '';
    public type: string = '';

    constructor( type?: string, name?: string, value?: string ) {
        this.type = type;
        this.name = name;
        this.value = value;
    }
}

export class Postback {
    public basePostbackUrl: string = '';
    public postbackWhenConversionApproved: boolean;
    public postbackEnabled: boolean;
    public postbackParameters: PostbackParameter[];

    constructor() {
    }
}
